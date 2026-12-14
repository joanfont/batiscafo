const fetch = require('sync-fetch')

const API_URL = process.env.REACT_APP_API_URL

export interface Song {
  id: string;
  title: string;
  album: string;
  url: string;
  lyrics: string;
  excerpt: string;
}
  
export function getSongs(): Array<Song> {
  let response = fetch(API_URL + '/tracks')
  return response.json()

}

export function getSongOfDay(day: string): Song {
  let response = fetch(API_URL + '/today?date=' + day)
  return response.json()
}

export const songs: Array<Song> = getSongs() 

export function sanitizeSongName(songName: string): string {
  return songName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[- "()]/g, "")
    .toLowerCase();
}
