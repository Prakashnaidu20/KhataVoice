const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm'), path = require('node:path'), K = require('../public/core');
test('English credit: spoken amount and plural quantity', () => {
  const r = K.parse('Ramesh bought two kilos of rice on credit for two hundred rupees');
  assert.deepEqual([r.language,r.customer,r.item,r.quantity,r.amount,r.type,K.validate(r)], ['en','ramesh','Rice','2 kilos',200,'credit',null]);
});
test('English compound numbers and high-value amount', () => {
  assert.equal(K.parse('Ramesh credit six thousand five hundred rupees').amount,6500);
  assert.equal(K.parse('Ramesh credit one hundred and fifty rupees').amount,150);
  assert.equal(K.parse('Ramesh credit twenty-five rupees').amount,25);
  assert.equal(K.parse('Ramesh credit two three rupees').amount,null);
  assert.equal(K.parse('Ramesh credit minus two hundred rupees').amount,null);
  assert.equal(K.parse('Ramesh credit two point five rupees').amount,null);
  assert.equal(K.parse('Ramesh credit 200 rupees or 300 rupees').amount,null);
});
test('English intent routing, cash and repayment', () => {
  for (const [text,intent] of [['What is Ramesh’s balance?','balance'],['How much does Ramesh owe?','balance'],['Today’s summary','summary'],['Send Ramesh a reminder','reminder']]) assert.equal(K.parse(text).intent,intent);
  assert.equal(K.parse('Lakshmi paid 180 rupees cash for 1 litre oil').type,'cash');
  assert.equal(K.parse('Ramesh paid back 100 rupees').type,'repayment');
  assert.equal(K.decision('yes'),true); assert.equal(K.decision('no'),false);
  assert.equal(K.validate(K.parse('Ramesh credit two kilos of rice')),'amount');
});
test('English UI wiring, speech locale, digits and reminder draft', () => {
  const storage = new Map(); let app;
  class Component { constructor() {} setState(p,cb) { this.state={...this.state,...p}; if(cb)cb(); } }
  const sandbox = { window:{KV:K}, React:{Component,createElement:(...a)=>a}, ReactDOM:{render:(a)=>{app=new a[0]();}}, document:{getElementById:()=>null}, navigator:{onLine:false}, localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}, Intl, console, Date };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../public/app.js'),'utf8')+'\nthis.ui = {L,codes,demo};',sandbox);
  app.state.lang='en';
  assert.equal(app.t().home,'Home'); assert.equal(app.rupees(),'rupees'); assert.equal(sandbox.ui.codes.en,'en-IN');
  assert.equal(app.sayAmount(6500),'six, five, zero, zero'); assert.equal(app.sayAmount(6500.5),'six, five, zero, zero, point, five');
  for(const lang of ['hi','te','ta']) assert.deepEqual(Object.keys(sandbox.ui.L.en).sort(),Object.keys(sandbox.ui.L[lang]).sort());
  assert.ok(sandbox.ui.demo.en.length>=5);
  app.speak=()=>{}; app.draftReminder('ramesh'); assert.match(app.state.reminder.msg,/Hello Ramesh.*1,250/);
  assert.match(JSON.stringify(app.render()),/English/);
});
