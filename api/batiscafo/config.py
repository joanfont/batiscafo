import decouple


class Config:

    @property
    def LYRICS_PATH(self) -> str:
        return decouple.config('LYRICS_PATH')

    @property
    def EXCERPT_MAX_LINES_PER_PARAGRAPH(self) -> int:
        return decouple.config('EXCERPT_MAX_LINES_PER_PARAGRAPH', cast=int, default=2)
    
    @property
    def SONG_ROTATION_DAYS(self) -> int:
        return decouple.config('SONG_ROTATION_DAYS', cast=int, default=7)

    @property
    def REDIS_HOST(self):
        return decouple.config('REDIS_HOST')
    
    @property
    def REDIS_PORT(self):
        return decouple.config('REDIS_PORT', cast=int)

config = Config()