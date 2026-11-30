'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');

async function freePort() {
    const server = net.createServer();
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const port = server.address().port;
    await new Promise(resolve => server.close(resolve));
    return port;
}

async function waitForServer(url) {
    for (let i = 0; i < 80; i++) {
        try {
            const response = await fetch(url + '/api/status');
            if (response.ok) return response.json();
        } catch { /* Allow time for server startup. */ }
        await new Promise(resolve => setTimeout(resolve, 50));
    }
    throw new Error('App did not become ready');
}

async function stop(child) {
    if (!child || child.exitCode !== null) return;
    const exited = new Promise(resolve => child.once('exit', resolve));
    child.kill();
    await exited;
}

test('judge startup: no .env, no key, all assets served, data survives restart', async () => {
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'khata-start-'));
    const port = await freePort();
    const base = `http://127.0.0.1:${port}`;
    const environment = {
        ...process.env,
        HOST: '0.0.0.0',
        PORT: String(port),
        DB_PATH: path.join(temp, 'ledger.sqlite'),
        GEMINI_API_KEY: '',
    };
    // Use the container entrypoint, which does not load or require .env.
    const start = () => spawn(process.execPath, ['server.js'], {
        cwd: path.resolve(__dirname, '..'),
        env: environment,
        stdio: 'ignore',
    });
    let child;
    try {
        child = start();
        const status = await waitForServer(base);
        assert.equal(status.cloudAI, false);
        const home = await fetch(base + '/');
        assert.equal(home.status, 200);
        assert.match(home.headers.get('content-type'), /text\/html/);
        assert.match(await home.text(), /<title>KhataVoice/);
        for (const asset of ['/app.js', '/core.js', '/style.css', '/vendor/react.js', '/vendor/react-dom.js', '/sw.js', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/icon-512.png']) {
            const response = await fetch(base + asset);
            assert.equal(response.status, 200, asset);
            assert.ok((await response.arrayBuffer()).byteLength > 0, asset);
        }
        const payload = { id: 'judge-demo-001', customer: 'ramesh', amount: 200, type: 'credit', item: 'Rice', quantity: '2 kg', date: new Date().toISOString() };
        const sync = await fetch(base + '/api/sync', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({rows: [payload]}) });
        assert.equal(sync.status, 200);
        assert.deepEqual((await sync.json()).rejected, []);
        await stop(child);
        child = start();
        await waitForServer(base);
        const ledger = await (await fetch(base + '/api/ledger')).json();
        assert.ok(ledger.rows.some(row => row.id === payload.id && row.amount === 200));
    } finally {
        await stop(child);
        fs.rmSync(temp, {recursive: true, force: true});
    }
});
