const test = require('node:test'), assert = require('node:assert/strict'), { spawn } = require('node:child_process'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
test('HTTP backend persists confirmed entries and handles repeated sync', async () => { let temp = fs.mkdtempSync(path.join(os.tmpdir(), 'kvtest-')), port = String(35000 + Math.floor(Math.random() * 10000)), base = 'http://127.0.0.1:' + port; let proc = spawn(process.execPath, ['server.js'], { env: { ...process.env, PORT: port, DB_PATH: path.join(temp, 'ledger.sqlite'), GEMINI_API_KEY: '' }, stdio: 'ignore' }); try {
    for (let i = 0; i < 50; i++) {
        try {
            if ((await fetch(base + '/api/status')).ok)
                break;
        }
        catch { }
        await new Promise(r => setTimeout(r, 50));
    }
    let post = async (url, data) => { let r = await fetch(base + url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }); assert.equal(r.status, 200); return r.json(); };
    let home = await fetch(base);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /KhataVoice/);
    let parsed = await post('/api/parse', { text: 'Ramesh ko 200 udhaar, 2 kilo chawal' });
    assert.equal(parsed.amount, 200);
    let row = { ...parsed, id: 'test-entry-001', date: new Date().toISOString() };
    let x = await post('/api/sync', { rows: [row] });
    assert.equal(x.rows.length, 5);
    assert.equal(x.rejected.length, 0);
    let again = await post('/api/sync', { rows: [row] });
    assert.equal(again.rows.length, 5);
    let bad = await post('/api/sync', { rows: [{ ...row, id: 'test-bad-001', amount: -50 }] });
    assert.deepEqual(bad.rejected, ['test-bad-001']);
    let over = await post('/api/sync', { rows: [{ ...row, id: 'test-over-001', amount: 2000, type: 'repayment' }] });
    assert.deepEqual(over.rejected, ['test-over-001']);
    let ledger = await (await fetch(base + '/api/ledger')).json();
    assert.equal(ledger.rows.length, 5);
}
finally {
    proc.kill();
    await new Promise(r => proc.once('exit', r));
    fs.rmSync(temp, { recursive: true, force: true });
} });
