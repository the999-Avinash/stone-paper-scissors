const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const source = readFileSync(require('node:path').join(__dirname,'../app.js'),'utf8');
function game(random) {
  const scores = {'#msg': {style:{}}, '#user-score': {}, '#comp-score': {}};
  const choices = ['rock','paper','scissors'].map(id => ({id, addEventListener(_, handler){this.click=handler;}}));
  vm.runInNewContext(source,{document:{querySelector:s=>scores[s],querySelectorAll:()=>choices},Math:{random:()=>random,floor:Math.floor}});
  return {scores,click:id=>choices.find(c=>c.id===id).click()};
}
test('winning round increments only player score',()=>{const g=game(0);g.click('paper');g.click('paper');assert.equal(g.scores['#user-score'].textContent,2);assert.equal(g.scores['#comp-score'].textContent,undefined);assert.match(g.scores['#msg'].textContent,/You win/);});
test('losing round increments computer score',()=>{const g=game(0);g.click('scissors');assert.equal(g.scores['#comp-score'].textContent,1);assert.match(g.scores['#msg'].textContent,/You lost/);});
test('draw changes neither score',()=>{const g=game(0);g.click('rock');assert.equal(g.scores['#user-score'].textContent,undefined);assert.equal(g.scores['#comp-score'].textContent,undefined);assert.match(g.scores['#msg'].textContent,/Draw/);});
