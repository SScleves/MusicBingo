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
      { e: "🚐", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/A-Team-Logo.svg/330px-A-Team-Logo.svg.png", s: "The A-Team", t: "Theme", id: "3zcJ0RmsppfmRvKRxzcbNi" },
      { e: "💍", img: "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg", s: "The Lord of the Rings", t: "Concerning Hobbits", a: "Howard Shore", id: "644es5aYPJghtZLjM1rmSP" },
      { e: "🌌", img: "https://upload.wikimedia.org/wikipedia/en/8/87/StarWarsMoviePoster1977.jpg", s: "Star Wars", t: "Main Title", a: "John Williams" },
      { e: "🚗", s: "Knight Rider", t: "Theme", a: "Stu Phillips", id: "2R2gMe3zb9BgCdT2PZh1s3" },
      { e: "🧙", img: "https://thumb.wikimedia.org/wikipedia/en/thumb/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_banner.jpg/330px-Harry_Potter_and_the_Philosopher%27s_Stone_banner.jpg", s: "Harry Potter", t: "Hedwig's Theme", a: "John Williams", id: "1n8NKQRg8LVHy7oUhUgbFF" },
      { e: "🥊", img: "https://upload.wikimedia.org/wikipedia/en/f/f4/Rocky_iii_poster.jpg", s: "Rocky III", t: "Eye of the Tiger", a: "Survivor", id: "2HHtWyy5CgaQbC7XSoOb0e" },
      { e: "👻", img: "https://upload.wikimedia.org/wikipedia/en/2/2f/Ghostbusters_%281984%29_theatrical_poster.png", s: "Ghostbusters", t: "Ghostbusters", a: "Ray Parker Jr.", id: "3m0y8qLoznUYi73SUBP8GI" },
      { e: "❄️", img: "https://upload.wikimedia.org/wikipedia/en/0/05/Frozen_%282013_film%29_poster.jpg", s: "Frozen", t: "Let It Go", a: "Idina Menzel" },
      { e: "🎤", img: "https://upload.wikimedia.org/wikipedia/en/1/1e/8_Mile_official_poster.jpg", s: "8 Mile", t: "Lose Yourself", a: "Eminem" },
      { e: "🍌", img: "https://upload.wikimedia.org/wikipedia/en/2/29/Despicable_Me_2_poster.jpg", s: "Despicable Me 2", t: "Happy", a: "Pharrell Williams", id: "60nZcImufyMA1MKQY3dcCH" },
      { e: "🦖", img: "https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg", s: "Jurassic Park", t: "Theme", a: "John Williams", id: "0aUFxsAK1fhEFsYbggzU1e" },
      { e: "🏴‍☠️", img: "https://upload.wikimedia.org/wikipedia/en/8/89/Pirates_of_the_Caribbean_-_The_Curse_of_the_Black_Pearl.png", s: "Pirates of the Caribbean", t: "He's a Pirate", a: "Klaus Badelt" },
      { e: "👑", img: "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c4/Fresh_Prince_Bel_Aire_logo.svg/330px-Fresh_Prince_Bel_Aire_logo.svg.png", s: "The Fresh Prince of Bel-Air", t: "Theme", a: "DJ Jazzy Jeff & The Fresh Prince", id: "0UREO3QWbXJW3gOUXpK1am" },
      { e: "📎", s: "The Office", t: "Theme", id: "5qxv6jEm7CMgP663kw09OP" },
      { e: "🤖", img: "https://upload.wikimedia.org/wikipedia/en/6/6d/The_Terminator.png", s: "The Terminator", t: "Theme", a: "Brad Fiedel", id: "4YrVtcY2gXTqJzRitYOLwH" },
      { e: "🤠", img: "https://upload.wikimedia.org/wikipedia/en/4/4c/Raiders_of_the_Lost_Ark.jpg", s: "Indiana Jones", t: "Raiders March", a: "John Williams" },
      { e: "🐎", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/The_Magnificent_Seven_%281960_poster%29.jpg/330px-The_Magnificent_Seven_%281960_poster%29.jpg", s: "The Magnificent Seven", t: "Main Title", a: "Elmer Bernstein", id: "0lEtONdoCJJwUfmXUS2Zmk" },
      { e: "🏛️", img: "https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png", s: "Gladiator", t: "Now We Are Free", a: "Hans Zimmer Lisa Gerrard" },
      { e: "🦸", img: "https://upload.wikimedia.org/wikipedia/en/b/b0/Superman_%281978_film_poster%29.jpg", s: "Superman", t: "Theme", a: "John Williams", id: "4tABZngfyleLXr5wxHgRxZ" },
      { e: "🦇", img: "https://upload.wikimedia.org/wikipedia/en/5/5a/Batman_%281989%29_theatrical_poster.jpg", s: "Batman", t: "Theme (1989 film)", a: "Danny Elfman", id: "50csT5Qb2qOF7lHdDQ1Sbx" },
      { e: "✈️", img: "https://upload.wikimedia.org/wikipedia/en/4/46/Top_Gun_Movie.jpg", s: "Top Gun", t: "Danger Zone", a: "Kenny Loggins", id: "3hMHG6lx9QHVcfYSUr5PoM" },
      { e: "💣", img: "https://upload.wikimedia.org/wikipedia/en/e/e1/MissionImpossiblePoster.jpg", s: "Mission: Impossible", t: "Theme", a: "Lalo Schifrin" },
      { e: "🍸", img: "https://thumb.wikimedia.org/wikipedia/en/thumb/4/43/Dr._No_-_UK_cinema_poster.jpg/330px-Dr._No_-_UK_cinema_poster.jpg", s: "James Bond", t: "James Bond Theme", a: "John Barry", id: "2VSFOKsNSH9dBQ8BIZ8o2m" },
      { e: "☕", s: "Friends", t: "I'll Be There for You", a: "The Rembrandts", id: "15tHagkk8z306XkyOHqiip" },
      { e: "🚢", img: "https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png", s: "Titanic", t: "My Heart Will Go On", a: "Céline Dion", id: "33LC84JgLvK2KuW43MfaNq" },
      { e: "🐉", s: "Game of Thrones", t: "Main Title", a: "Ramin Djawadi", id: "0M9QjRGZhvqJATvgQS4Hob" },
      { e: "🐾", img: "https://upload.wikimedia.org/wikipedia/en/9/96/Pink_panther63.jpg", s: "The Pink Panther", t: "Theme", a: "Henry Mancini", id: "0juPSJLFnLFim7BK6VzTes" },
      { e: "🚲", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Stranger_Things_logo.png/330px-Stranger_Things_logo.png", s: "Stranger Things", t: "Main Theme", a: "Kyle Dixon & Michael Stein", id: "0kwuKfWntoGh0EWyYb7Mpf" },
      { e: "🚓", img: "https://upload.wikimedia.org/wikipedia/en/a/a2/Beverly_Hills_Cop.jpg", s: "Beverly Hills Cop", t: "Axel F", a: "Harold Faltermeyer", id: "4QGYzN1eTPaQOaP3hMUUBi" },
      { e: "🍩", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/The_Simpsons_yellow_logo.svg/330px-The_Simpsons_yellow_logo.svg.png", s: "The Simpsons", t: "Theme", id: "7tfHoogy2kSg1R1ZeZZJF1" },
      { e: "💼", img: "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg", s: "Pulp Fiction", t: "Misirlou", a: "Dick Dale", id: "1ZZ45sLJAeOMpmW807hIm8" },
      { e: "👽", img: "https://thumb.wikimedia.org/wikipedia/en/thumb/5/5e/The_X-Files_original_title_screen.webp/330px-The_X-Files_original_title_screen.webp", s: "The X-Files", t: "Theme", a: "Mark Snow", id: "4th0mPYPuZUs564oCu5I1U" }
    ]
  }
];
if (typeof module !== "undefined") module.exports = ROUNDS;
