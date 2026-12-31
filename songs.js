// Rounds and songs. To add a round, copy a block and change id, name and songs.
// mode "song":   card shows the song title, artist underneath.
// mode "screen": card shows the film or show, song title underneath.
// id = Spotify track id (play button opens that track). Without id the play
// button opens a Spotify search for the song.
var ROUNDS = [
  {
    id: "screen", name: "Movies & TV", mode: "screen",
    playlist: "https://open.spotify.com/playlist/7d6pcLknylV2uDzTl5jEx0",
    songs: [
      { s: "The A-Team", t: "Theme", id: "3zcJ0RmsppfmRvKRxzcbNi" },
      { s: "The Lord of the Rings", t: "Concerning Hobbits", a: "Howard Shore", id: "644es5aYPJghtZLjM1rmSP" },
      { s: "Star Wars", t: "Main Title", a: "John Williams" },
      { s: "Knight Rider", t: "Theme", a: "Stu Phillips", id: "2R2gMe3zb9BgCdT2PZh1s3" },
      { s: "Harry Potter", t: "Hedwig's Theme", a: "John Williams", id: "1n8NKQRg8LVHy7oUhUgbFF" },
      { s: "Rocky III", t: "Eye of the Tiger", a: "Survivor", id: "2HHtWyy5CgaQbC7XSoOb0e" },
      { s: "Ghostbusters", t: "Ghostbusters", a: "Ray Parker Jr.", id: "3m0y8qLoznUYi73SUBP8GI" },
      { s: "Frozen", t: "Let It Go", a: "Idina Menzel" },
      { s: "8 Mile", t: "Lose Yourself", a: "Eminem" },
      { s: "Despicable Me 2", t: "Happy", a: "Pharrell Williams", id: "60nZcImufyMA1MKQY3dcCH" },
      { s: "Jurassic Park", t: "Theme", a: "John Williams", id: "0aUFxsAK1fhEFsYbggzU1e" },
      { s: "Pirates of the Caribbean", t: "He's a Pirate", a: "Klaus Badelt" },
      { s: "The Fresh Prince of Bel-Air", t: "Theme", a: "DJ Jazzy Jeff & The Fresh Prince", id: "0UREO3QWbXJW3gOUXpK1am" },
      { s: "The Office", t: "Theme", id: "5qxv6jEm7CMgP663kw09OP" },
      { s: "The Terminator", t: "Theme", a: "Brad Fiedel", id: "4YrVtcY2gXTqJzRitYOLwH" },
      { s: "Indiana Jones", t: "Raiders March", a: "John Williams" },
      { s: "The Magnificent Seven", t: "Main Title", a: "Elmer Bernstein", id: "0lEtONdoCJJwUfmXUS2Zmk" },
      { s: "Gladiator", t: "Now We Are Free", a: "Hans Zimmer Lisa Gerrard" },
      { s: "Superman", t: "Theme", a: "John Williams", id: "4tABZngfyleLXr5wxHgRxZ" },
      { s: "Batman", t: "Theme (1989 film)", a: "Danny Elfman", id: "50csT5Qb2qOF7lHdDQ1Sbx" },
      { s: "Top Gun", t: "Danger Zone", a: "Kenny Loggins", id: "3hMHG6lx9QHVcfYSUr5PoM" },
      { s: "Mission: Impossible", t: "Theme", a: "Lalo Schifrin" },
      { s: "James Bond", t: "James Bond Theme", a: "John Barry", id: "2VSFOKsNSH9dBQ8BIZ8o2m" },
      { s: "Friends", t: "I'll Be There for You", a: "The Rembrandts", id: "15tHagkk8z306XkyOHqiip" },
      { s: "Titanic", t: "My Heart Will Go On", a: "Céline Dion", id: "33LC84JgLvK2KuW43MfaNq" },
      { s: "Game of Thrones", t: "Main Title", a: "Ramin Djawadi", id: "0M9QjRGZhvqJATvgQS4Hob" },
      { s: "The Pink Panther", t: "Theme", a: "Henry Mancini", id: "0juPSJLFnLFim7BK6VzTes" },
      { s: "Stranger Things", t: "Main Theme", a: "Kyle Dixon & Michael Stein", id: "0kwuKfWntoGh0EWyYb7Mpf" },
      { s: "Beverly Hills Cop", t: "Axel F", a: "Harold Faltermeyer", id: "4QGYzN1eTPaQOaP3hMUUBi" },
      { s: "The Simpsons", t: "Theme", id: "7tfHoogy2kSg1R1ZeZZJF1" },
      { s: "Pulp Fiction", t: "Misirlou", a: "Dick Dale", id: "1ZZ45sLJAeOMpmW807hIm8" },
      { s: "The X-Files", t: "Theme", a: "Mark Snow", id: "4th0mPYPuZUs564oCu5I1U" }
    ]
  }
];
if (typeof module !== "undefined") module.exports = ROUNDS;
