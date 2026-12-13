# Stone Paper Scissors | Game Logic Exercise

A programming exercise based on the classic three-choice game.

## Objective

Explore conditional logic, user interaction and outcome evaluation through a simple game.

## Game rules

| Choice | Defeats |
| --- | --- |
| Stone | Scissors |
| Paper | Stone |
| Scissors | Paper |

Matching choices result in a draw.

## Source code

```bash
git clone https://github.com/the999-Avinash/stone-paper-scissors.git
cd stone-paper-scissors
```

Open `index.html` in a modern browser to play. No package installation is required.

## Automated tests

Run `node --test tests/*.test.cjs` using Node.js 22. Tests cover all nine round combinations, invalid moves and simulated score/message updates. GitHub Actions executes the suite on pushes and pull requests. Browser rendering is not covered.

## Author

[Avinash Dubey](https://github.com/the999-Avinash)
