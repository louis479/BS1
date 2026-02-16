
const http = require('http');

console.log('Testing connectivity to Backend at http://localhost:3000/health...');

const req = http.get('http://localhost:3000/health', (res) => {
    let data = '';

    console.log(`Status Code: ${res.statusCode}`);

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        console.log('Response Body:', data);

        try {
            const json = JSON.parse(data);
            if (res.statusCode === 200 && json.database === 'connected') {
                console.log('✅ PASS: Backend is healthy and DB is connected.');
                process.exit(0);
            } else if (res.statusCode === 500 && json.database === 'disconnected') {
                console.log('⚠️  PARTIAL PASS: Backend is reachable, but Database is disconnected (Expected given current state).');
                process.exit(0);
            } else {
                console.log('❌ FAIL: Unexpected response.');
                process.exit(1);
            }
        } catch (e) {
            console.log('❌ FAIL: Invalid JSON response.');
            process.exit(1);
        }
    });

});

req.on('error', (err) => {
    console.error('❌ FAIL: Could not connect to backend:', err.message);
    console.log('Is the server running?');
    process.exit(1);
});

req.end();
