const outcomes = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
function evaluateRound(user, computer) {
  if (!Object.hasOwn(outcomes, user) || !Object.hasOwn(outcomes, computer)) throw new RangeError('Invalid choice');
  return user === computer ? 'draw' : outcomes[user] === computer ? 'win' : 'loss';
}
if (typeof module !== 'undefined') module.exports = { evaluateRound };
if (typeof document !== 'undefined') {
  let userScore = 0, compScore = 0;
  const msg = document.querySelector('#msg');
  const user = document.querySelector('#user-score');
  const comp = document.querySelector('#comp-score');
  document.querySelectorAll('.choice').forEach(choice => {
    choice.addEventListener('click', () => {
      const move = choice.id;
      const options = Object.keys(outcomes);
      const computer = options[Math.floor(Math.random() * options.length)];
      const result = evaluateRound(move, computer);
      if (result === 'win') user.textContent = ++userScore;
      if (result === 'loss') comp.textContent = ++compScore;
      msg.textContent = result === 'draw' ? 'Draw. Play again!' : result === 'win' ? 'You win! ' + move + ' beats ' + computer : 'You lost. ' + computer + ' beats ' + move;
      msg.style.backgroundColor = result === 'win' ? '#166534' : result === 'loss' ? '#991b1b' : '#081b31';
    });
  });
}
