# Dreamer

A tic-tac-toe game with stars and moons, written in plain HTML, CSS and JavaScript.

## Play

Download the repo and open `index.html` in a browser. There is nothing to install.

- **Computer, hard:** looks ahead through every possible move, so the best you can do is draw.
- **Computer, easy:** picks random squares.
- **Two players:** take turns on the same device.

Stars go first, then the starting side alternates each game.

## Test

With Node.js 18 or later:

```sh
node --test
```

The tests play every possible game against the hard computer and check that it never loses.

## Files

- `logic.js`: rules and computer player
- `game.js`: board, turns and scores
- `logic.test.js`: tests
