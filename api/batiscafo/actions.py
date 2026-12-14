from __future__ import annotations

from datetime import date
import random


from batiscafo.builder import SongBuilder
from batiscafo.config import config
from batiscafo.extractor import LyricExtractor
from batiscafo.model import Song
from batiscafo.repository import LyricRepository, UsedSongRepository, CachedFileSystemLyricRepository, RedisUsedSongRepository
from batiscafo.utils import Calendar


class GetSongByIdWithExcerpt:

    def __init__(
        self,
        lyric_repository: LyricRepository=None,
        lyric_extractor: LyricExtractor=None,
        song_builder: SongBuilder=None
    ):
        self._lyric_repository = lyric_repository or CachedFileSystemLyricRepository()
        self._lyric_extractor = lyric_extractor or LyricExtractor()
        self._song_builder = song_builder or SongBuilder()

    def execute(self, id) -> Song:
        random_song = self._lyric_repository.get_by_song_id(id)
        excerpt = self._lyric_extractor.execute(random_song.lyrics)
        return self._song_builder \
            .with_id(random_song.id) \
            .with_title(random_song.title) \
            .with_album(random_song.album) \
            .with_url(random_song.url) \
            .with_lyrics(random_song.lyrics) \
            .with_excerpt(excerpt) \
            .build()


class GetSongOfDay:

    def __init__(
        self,
        get_song_by_id_with_excerpt: GetSongByIdWithExcerpt=None,
        lyric_repository: LyricRepository=None, 
        used_song_repository: UsedSongRepository=None,
        calendar: Calendar=None,
        song_rotation_days: int=None
    ):
        self._get_song_by_id_with_excerpt = get_song_by_id_with_excerpt or GetSongByIdWithExcerpt()
        self._lyric_repository = lyric_repository or CachedFileSystemLyricRepository()
        self._used_song_repository = used_song_repository or RedisUsedSongRepository()
        self._calendar = calendar or Calendar()
        self._song_rotation_days = song_rotation_days or config.SONG_ROTATION_DAYS

    def execute(self, day: date, overwrite: bool=False) -> Song:
        today_saved_song = None
        
        if not overwrite:
            today_saved_song = self._used_song_repository.get_for_date(day)
            
        if today_saved_song is not None:
            return today_saved_song
        
        all_songs = self._lyric_repository.get_all()
        played_songs = self._used_song_repository.get_used_songs()

        eligible_songs = self._get_eligible_songs(all_songs, played_songs)
        song = random.choice(eligible_songs)

        song_with_excerpt = self._get_song_by_id_with_excerpt.execute(song.id)

        song_rotation_seconds = self._song_rotation_days * 24 * 60 * 60
        self._used_song_repository.set_for_date(song_with_excerpt, day, ttl=song_rotation_seconds)

        return song_with_excerpt
    
    def _get_eligible_songs(self, all_songs: list[Song], played_songs: list[Song]) -> list[Song]:
        played_song_ids = set(map(lambda s: s.id, played_songs))
        return list(filter(lambda s: s.id not in played_song_ids, all_songs))
    

class GetSongs:

    def __init__(
        self, 
        lyric_repository: LyricRepository=None
    ):
        self._lyric_repository = lyric_repository or CachedFileSystemLyricRepository()

    def execute(self) -> list[Song]:
        return self._lyric_repository.get_all()