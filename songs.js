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
  },
  {
    id: "classics", name: "Classics", mode: "song",
    playlists: [
      { name: "English 1980 to 2025", url: "https://open.spotify.com/playlist/2vZNgZZM8qtVdteuPZSBeG" },
      { name: "Español 2000 to 2025", url: "https://open.spotify.com/playlist/5KsA7GhReRPA7HgXX0nqYo" }
    ],
    songs: [
      { y: 1980, lang: "en", t: "Call Me", a: "Blondie" },
      { y: 1981, lang: "en", t: "Bette Davis Eyes", a: "Kim Carnes" },
      { y: 1982, lang: "en", t: "Physical", a: "Olivia Newton-John" },
      { y: 1983, lang: "en", t: "Every Breath You Take", a: "The Police" },
      { y: 1984, lang: "en", t: "When Doves Cry", a: "Prince", id: "6sby78fghipoXHQLeeZFFH" },
      { y: 1985, lang: "en", t: "Careless Whisper", a: "George Michael", id: "5WDLRQ3VCdVrKw0njWe5E5" },
      { y: 1986, lang: "en", t: "That's What Friends Are For", a: "Dionne Warwick & Friends", id: "1OzrlK57iLTIjmbZC1ppWM" },
      { y: 1987, lang: "en", t: "Walk Like an Egyptian", a: "The Bangles", id: "1Jwc3ODLQxtbnS8M9TflSP" },
      { y: 1988, lang: "en", t: "Faith", a: "George Michael", id: "1BPV0o3XxA6vItAFSrMMEj" },
      { y: 1989, lang: "en", t: "Look Away", a: "Chicago", id: "5VpJrXw5GRP0tSFXAzrRM5" },
      { y: 1990, lang: "en", t: "Hold On", a: "Wilson Phillips" },
      { y: 1991, lang: "en", t: "(Everything I Do) I Do It for You", a: "Bryan Adams" },
      { y: 1992, lang: "en", t: "End of the Road", a: "Boyz II Men" },
      { y: 1993, lang: "en", t: "I Will Always Love You", a: "Whitney Houston", id: "4eHbdreAnSOrDDsFfc4Fpm" },
      { y: 1994, lang: "en", t: "The Sign", a: "Ace of Base", id: "0hrBpAOgrt8RXigk83LLNE" },
      { y: 1995, lang: "en", t: "Gangsta's Paradise", a: "Coolio", id: "1DIXPcTDzTj8ZMHt3PDt8p" },
      { y: 1996, lang: "en", t: "Macarena", a: "Los Del Rio", id: "7obdw7ZGr6l1GqSBkFiY11" },
      { y: 1997, lang: "en", t: "Candle in the Wind 1997", a: "Elton John" },
      { y: 1998, lang: "en", t: "Too Close", a: "Next", id: "5IFCyWplye09HytIP80RCF" },
      { y: 1999, lang: "en", t: "Believe", a: "Cher", id: "2goLsvvODILDzeeiT4dAoR" },
      { y: 2000, lang: "en", t: "Breathe", a: "Faith Hill", id: "3y4LxiYMgDl4RethdzpmNe" },
      { y: 2001, lang: "en", t: "Hanging by a Moment", a: "Lifehouse" },
      { y: 2002, lang: "en", t: "How You Remind Me", a: "Nickelback", id: "0gmbgwZ8iqyMPmXefof8Yf" },
      { y: 2003, lang: "en", t: "In da Club", a: "50 Cent" },
      { y: 2004, lang: "en", t: "Yeah!", a: "Usher", id: "5rb9QrpfcKFHM1EUbSIurX" },
      { y: 2005, lang: "en", t: "We Belong Together", a: "Mariah Carey" },
      { y: 2006, lang: "en", t: "Bad Day", a: "Daniel Powter", id: "0mUyMawtxj1CJ76kn9gIZK" },
      { y: 2007, lang: "en", t: "Irreplaceable", a: "Beyoncé", id: "6RX5iL93VZ5fKmyvNXvF1r" },
      { y: 2008, lang: "en", t: "Low", a: "Flo Rida", id: "0CAfXk7DXMnon4gLudAp7J" },
      { y: 2009, lang: "en", t: "Boom Boom Pow", a: "The Black Eyed Peas" },
      { y: 2010, lang: "en", t: "Tik Tok", a: "Kesha", id: "0HPD5WQqrq7wPWR7P7Dw1i" },
      { y: 2011, lang: "en", t: "Rolling in the Deep", a: "Adele", id: "4OSBTYWVwsQhGLF9NHvIbR" },
      { y: 2012, lang: "en", t: "Somebody That I Used to Know", a: "Gotye", id: "62oaDoBveZxvZb94ziiMXi" },
      { y: 2013, lang: "en", t: "Thrift Shop", a: "Macklemore & Ryan Lewis", id: "7bYZBVrnRfqeaPbhRyEvK3" },
      { y: 2014, lang: "en", t: "Happy", a: "Pharrell Williams" },
      { y: 2015, lang: "en", t: "Uptown Funk", a: "Mark Ronson & Bruno Mars", id: "32OlwWuMpZ6b0aN2RZOeMS" },
      { y: 2016, lang: "en", t: "Love Yourself", a: "Justin Bieber" },
      { y: 2017, lang: "en", t: "Shape of You", a: "Ed Sheeran", id: "7qiZfU4dY1lWllzX7mPBI3" },
      { y: 2018, lang: "en", t: "God's Plan", a: "Drake" },
      { y: 2019, lang: "en", t: "Old Town Road", a: "Lil Nas X", id: "2YpeDb67231RjR0MgVLzsG" },
      { y: 2020, lang: "en", t: "Blinding Lights", a: "The Weeknd" },
      { y: 2021, lang: "en", t: "Levitating", a: "Dua Lipa", id: "39LLxExYz6ewLAcYrzQQyP" },
      { y: 2022, lang: "en", t: "Heat Waves", a: "Glass Animals" },
      { y: 2023, lang: "en", t: "Last Night", a: "Morgan Wallen" },
      { y: 2024, lang: "en", t: "Lose Control", a: "Teddy Swims" },
      { y: 2025, lang: "en", t: "Die with a Smile", a: "Lady Gaga & Bruno Mars" },
      { y: 2000, lang: "es", t: "A Puro Dolor", a: "Son by Four", id: "0OZX1hG9Q8J15nEtpzVGln" },
      { y: 2001, lang: "es", t: "Abrázame Muy Fuerte", a: "Juan Gabriel", id: "2nejvFyJeTDtMRP2nUMt0J" },
      { y: 2002, lang: "es", t: "Y Tú Te Vas", a: "Chayanne", id: "34hM4PLlhyBysgL50IWdHf" },
      { y: 2003, lang: "es", t: "Tal Vez", a: "Ricky Martin", id: "2VspVkHity8i4H9jammhhR" },
      { y: 2004, lang: "es", t: "Más Que Tu Amigo", a: "Marco Antonio Solís" },
      { y: 2005, lang: "es", t: "La Tortura", a: "Shakira & Alejandro Sanz", id: "53AafWSzYsiJKnAtJTUB5f" },
      { y: 2006, lang: "es", t: "Down", a: "R.K.M & Ken-Y", id: "0t0WIrjRcvgBAwLlby2gsZ" },
      { y: 2007, lang: "es", t: "Mi Corazoncito", a: "Aventura", id: "5I76YtdZkFQReVgKppRd78" },
      { y: 2008, lang: "es", t: "Te Quiero", a: "Flex", id: "6aS26FrP9rKm27VzYEryfw" },
      { y: 2009, lang: "es", t: "Te Presumo", a: "Banda el Recodo" },
      { y: 2010, lang: "es", t: "Cuando Me Enamoro", a: "Enrique Iglesias" },
      { y: 2011, lang: "es", t: "Corazón Sin Cara", a: "Prince Royce", id: "0u4N6w5lBw5xMrzJitRWUo" },
      { y: 2012, lang: "es", t: "Llamada de Mi Ex", a: "La Arrolladora Banda El Limón" },
      { y: 2013, lang: "es", t: "Vivir Mi Vida", a: "Marc Anthony", id: "3QHMxEOAGD51PDlbFPHLyJ" },
      { y: 2014, lang: "es", t: "Bailando", a: "Enrique Iglesias" },
      { y: 2015, lang: "es", t: "El Perdón", a: "Nicky Jam & Enrique Iglesias", id: "7qCAVkHWZkF44OzOUKf8Cr" },
      { y: 2016, lang: "es", t: "Hasta el Amanecer", a: "Nicky Jam", id: "5Fim1gaXBgsiFfsQAfQSDS" },
      { y: 2017, lang: "es", t: "Despacito", a: "Luis Fonsi & Daddy Yankee" },
      { y: 2019, lang: "es", t: "MIA", a: "Bad Bunny", id: "3gE4eQH3K83Sght0ZLvuBK" },
      { y: 2020, lang: "es", t: "Ritmo", a: "The Black Eyed Peas & J Balvin", id: "5NyS3oxTlos3Agl2YtZwrC" },
      { y: 2021, lang: "es", t: "Dakiti", a: "Bad Bunny & Jhay Cortez", id: "47EiUVwUp4C9fGccaPuUCS" },
      { y: 2022, lang: "es", t: "Me Porto Bonito", a: "Bad Bunny & Chencho Corleone", id: "6Sq7ltF9Qa7SNFBsV5Cogx" },
      { y: 2023, lang: "es", t: "Ella Baila Sola", a: "Eslabon Armado & Peso Pluma" },
      { y: 2024, lang: "es", t: "Gata Only", a: "FloyyMenor & Cris MJ", id: "6XjDF6nds4DE2BBbagZol6" },
      { y: 2025, lang: "es", t: "DTMF", a: "Bad Bunny", id: "3sK8wGT43QFpWrvNQsrQya" }
    ]
  }
];
if (typeof module !== "undefined") module.exports = ROUNDS;

// One game: films, TV and the year-end number ones all on the same cards.
// "Happy" is in both lists; it stays once, as the Despicable Me 2 square.
ROUNDS = [{
  id: "all", name: "Music Bingo",
  playlists: [
    { name: "Movies & TV", url: ROUNDS[0].playlist },
    { name: "English 1980 to 2025", url: ROUNDS[1].playlists[0].url },
    { name: "Español 2000 to 2025", url: ROUNDS[1].playlists[1].url }
  ],
  songs: ROUNDS[0].songs.concat(ROUNDS[1].songs.filter(function (s) { return !(s.t === "Happy" && s.y === 2014); }))
}];
