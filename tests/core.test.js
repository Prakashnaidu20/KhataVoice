const test = require('node:test'), assert = require('node:assert/strict'), K = require('../public/core');
for (let [lang, text] of [['hi', 'Ramesh ko 200 udhaar, 2 kilo chawal'], ['te', 'రమేష్ కి రెండు వందలు బాకీ, రెండు కిలో బియ్యం'], ['ta', 'ரமேஷ் இருநூறு கடன், இரண்டு கிலோ அரிசி']])
    test(lang + ' mixed-language entry', () => { let r = K.parse(text); assert.equal(r.customer, 'ramesh'); assert.equal(r.amount, 200); assert.equal(r.type, 'credit'); assert.equal(r.language, lang); assert.equal(K.validate(r), null); });
test('missing amount never guessed from quantity', () => assert.equal(K.validate(K.parse('Ramesh udhaar 2 kilo rice')), 'amount'));
test('ambiguous customer', () => assert.equal(K.validate(K.parse('Ramesh Rakesh 200 credit')), 'customer'));
test('multiple numbers without unit not guessed', () => assert.equal(K.parse('Ramesh 200 300 credit').amount, null));
test('number word normalization', () => assert.equal(K.parse('Ramesh do sau udhaar').amount, 200));
test('query routes', () => { assert.equal(K.parse('Ramesh ka kitna baaki hai').intent, 'balance'); assert.equal(K.parse('aaj ka hisaab').intent, 'summary'); assert.equal(K.parse('Ramesh ko reminder bhejo').intent, 'reminder'); });
test('cash and repayments accounting', () => { let r = K.seed(); r.push({ customer: 'ramesh', amount: 200, type: 'credit', date: new Date().toISOString() }, { customer: 'ramesh', amount: 100, type: 'repayment', date: new Date().toISOString() }, { customer: 'ramesh', amount: 80, type: 'cash', date: new Date().toISOString() }); assert.equal(K.balance(r, 'ramesh'), 1350); assert.deepEqual(K.summary(r), { sales: 460, cash: 360, credit: 200, pending: 2550, count: 4 }); });
test('yes no exact words', () => { assert.equal(K.decision('haan'), true); assert.equal(K.decision('లేదు'), false); assert.equal(K.decision('ஆம்'), true); assert.equal(K.decision('not yes'), null); });
test('fraud flags never verifies payment', () => { assert.equal(K.inspect({ transactionId: '123456789012', timestamp: new Date().toISOString(), success: true }).status, 'unverified'); assert.equal(K.inspect({ transactionId: '123', timestamp: new Date(Date.now() + 86400000).toISOString(), editSigns: true, success: false }).flags.length, 4); });
test('negative and excessive amounts rejected', () => { for (let amount of [-1, 0, Infinity, 10000001, 1.001])
    assert.equal(K.validate({ customer: 'ramesh', amount, type: 'credit' }), 'amount'); });
