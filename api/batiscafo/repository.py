from __future__ import annotations

from abc import ABCMeta, abstractmethod
from datetime import date
import glob
import json
import os
import random

from batiscafo.cache import connection, remember
from batiscafo.config import config
from batiscafo.encoder import SongEncoder, SongDecoder
from batiscafo.filesystem import FileSystem, LocalFileSystem
from batiscafo.builder import SongBuilder
from batiscafo.model import Song


class LyricRepository(metaclass=ABCMeta):

    @abstractmethod
    def get_all(self) -> list[Song]:
        pass

    @abstractmethod
    def get_by_song_id(self, song_id) -> Song:
        pass

    @abstractmethod
    def get_random_song(self) -> Song:
        pass



class FileSystemLyricRepository(LyricRepository):

    def __init__(self, base_path: str=None, filesystem: FileSystem=None, song_builder: SongBuilder=None):
        self.base_path = base_path or config.LYRICS_PATH
        self.filesystem = filesystem or LocalFileSystem()
        self.song_builder = song_builder or SongBuilder()

    def get_all(self) -> list[Song]:
        all_songs = self._get_all_songs()
        return list(map(self._get_song_by_file, all_songs))

    def get_by_song_id(self, song_id) -> Song:
        file_name_pattern = self._get_file_name(os.path.join('**', f'{song_id}'))
        found_songs = glob.glob(file_name_pattern, recursive=True)
        return self._get_song_by_file(found_songs[0])

    def get_random_song(self) -> Song:
        random_song_file = self._get_random_song_file()
        return self._get_song_by_file(random_song_file)

    def _get_all_songs(self) -> list[str]:
        all_songs_path = self._get_file_name(os.path.join('**', '*'))
        return glob.glob(all_songs_path, recursive=True)

    def _get_random_song_file(self) -> str:
        all_songs = self._get_all_songs()
        return random.choice(all_songs)

    def _get_song_by_file(self, file_path) -> Song:
        song = json.loads(self.filesystem.read(file_path, 'r'))

        return self.song_builder \
            .with_id(song['id']) \
            .with_title(song['title']) \
            .with_album(song['album']) \
            .with_url(song['url']) \
            .with_lyrics(song['lyrics']) \
            .build()


    def _get_file_name(self, song_id) -> str:
        return os.path.join(
            self.base_path,
            f'{song_id}.json'
        )

class CachedFileSystemLyricRepository(FileSystemLyricRepository):

    @remember('songs', 86400, SongEncoder, SongDecoder)
    def get_all(self) -> list[Song]:
        return super().get_all()

class UsedSongRepository(metaclass=ABCMeta):

    @abstractmethod
    def set_for_date(self, song: Song, day: date, ttl: int=None): 
        pass
    
    @abstractmethod
    def get_for_date(self, day: date) -> Song:
        pass

    @abstractmethod
    def get_used_songs(self) -> list[Song]:
        pass


class RedisUsedSongRepository(UsedSongRepository): 

    SEPARATOR = ':'
    DAILY_SONGS_PREFIX = ['daily', 'song']

    def __init__(self, redis_client=None):
        self._redis_client = redis_client or connection
        
    def set_for_date(self, song: Song, day: date, ttl: int=None):
        key = self._build_daily_key(day)
        song_str = self._serialize_song(song)
        connection.set(key, song_str, ex=ttl)

    def get_for_date(self, day: date) -> Song:
        key = self._build_daily_key(day)
        song_str = connection.get(key)
        if song_str is None:
            return None
        
        return self._unserialize_song(song_str)
    
    def get_used_songs(self) -> list[Song]:
        daily_songs_key = self.SEPARATOR.join(self.DAILY_SONGS_PREFIX)
        keys = self._redis_client.keys(f'{daily_songs_key}*')
        return list(map(self._get_by_key, keys))

    def _get_by_key(self, key: str) -> Song:
        song = connection.get(key)
        if not song:
            return None
        
        return self._unserialize_song(song)

    def _serialize_song(self, song: Song) -> str:
        return json.dumps(song, cls=SongEncoder)
    
    def _unserialize_song(self, song: str) -> Song:
        return json.loads(song, cls=SongDecoder)
    
    def _build_daily_key(self, day: date) -> str:
        return self.SEPARATOR.join(self.DAILY_SONGS_PREFIX + [day.isoformat()])
