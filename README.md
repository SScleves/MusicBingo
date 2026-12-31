# Music Bingo

Static site for a music bingo night. No server: a card is calculated from its card number, so the host can rebuild and check any card.

- `index.html`: player card (phone). Each phone gets a card number from 1000 to 9999.
- `host.html`: song list with play buttons, tick songs as played, check a card number.
- `print.html`: printable cards, numbered from 1.
- `songs.js`: the rounds and songs. Edit this to change or add a round.

A row, column or diagonal wins. The middle square is free.
