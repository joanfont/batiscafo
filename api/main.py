from datetime import date

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from batiscafo.actions import GetSongs, GetSongOfDay
from batiscafo.utils import Calendar

app = FastAPI(title="Grall", version="1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


@app.get('/tracks')
async def tracks():
    get_songs = GetSongs()
    songs = get_songs.execute()

    return JSONResponse(list(map(lambda s: s.as_dict(), songs)))


@app.get('/today')
async def today(day: date = None, overwrite: bool = False):
    day = day or Calendar().today()
    get_today_song = GetSongOfDay()
    song = get_today_song.execute(day, overwrite)
    
    return JSONResponse(song.as_dict())

