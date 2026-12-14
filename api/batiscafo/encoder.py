from json import JSONEncoder, JSONDecoder

from batiscafo.model import Song

class SongEncoder(JSONEncoder):

    def default(self, obj):

        if isinstance(obj, Song):
            return obj.as_dict()

        return super().default(obj)


class SongDecoder(JSONDecoder):
    def __init__(self, *args, **kwargs):
        JSONDecoder.__init__(self, object_hook=self.object_hook, *args, **kwargs)

    def object_hook(self, dct):
        return Song(
            dct['id'], 
            dct['title'], 
            dct['album'], 
            dct['url'], 
            dct['lyrics'], 
            dct['excerpt']
        )
