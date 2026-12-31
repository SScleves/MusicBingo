# Music Bingo

## Links

- Players (the card): https://sscleves.github.io/MusicBingo/
- Host: https://sscleves.github.io/MusicBingo/host.html
- Printable cards: https://sscleves.github.io/MusicBingo/print.html
One game: films, TV themes and the year-end number ones (English 1980 to 2025, Spanish 2000 to 2025) are mixed on the same cards, 102 songs.

- Spotify playlist (Movie & TV Bingo): https://open.spotify.com/playlist/7d6pcLknylV2uDzTl5jEx0
- Spotify playlist (Classics, English 1980 to 2025): https://open.spotify.com/playlist/2vZNgZZM8qtVdteuPZSBeG
- Spotify playlist (Classics, Español 2000 to 2025): https://open.spotify.com/playlist/5KsA7GhReRPA7HgXX0nqYo

## How a game runs

1. Each team opens the players link on one phone. The phone gets a card number and a card.
2. The host opens the host page, starts the Spotify playlist on shuffle, and ticks each song in the list as it plays.
3. Teams tap a square when they hear its theme. A full row, column or diagonal wins. The middle square is free.
4. The team shouts bingo and gives its card number. The host types it into "Check a card". The page rebuilds the card and compares it with the ticked songs.

Stamps stay on each team's phone. The host page does not see them; it only uses the card number and the host's own ticks.

Static site for a music bingo night. No server: a card is calculated from its card number, so the host can rebuild and check any card.

- `index.html`: player card (phone). Each phone gets a card number from 1000 to 9999.
- `host.html`: song list with play buttons, tick songs as played, check a card number.
- `print.html`: printable cards, numbered from 1.
- `songs.js`: the rounds and songs. Edit this to change or add a round.

A row, column or diagonal wins. The middle square is free.
