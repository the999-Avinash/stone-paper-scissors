const {test}=require('node:test'); const assert=require('node:assert/strict'); const {evaluateRound}=require('../app.js');
const expected={rock:['draw','loss','win'],paper:['win','draw','loss'],scissors:['loss','win','draw']};
const moves=['rock','paper','scissors'];
for(const a of moves) for(const [i,b] of moves.entries()) test(a+' vs '+b,()=>assert.equal(evaluateRound(a,b),expected[a][i]));
test('invalid move rejected',()=>assert.throws(()=>evaluateRound('invalid','rock'),RangeError));
