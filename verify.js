const http = require('http');

function makeRequest(data) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: '/api/v1/auth/login',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
        });

        req.on('error', (e) => reject(e));
        req.write(data);
        req.end();
    });
}

async function runTests() {
    console.log('Running Verification Tests...\n');

    // Test 1: Valid Login
    try {
        const validData = JSON.stringify({ email: 'user@example.com', password: 'password123' });
        const res1 = await makeRequest(validData);
        if (res1.status === 200 && res1.body.data.token) {
            console.log('✅ Valid Login: PASSED');
        } else {
            console.log('❌ Valid Login: FAILED', res1);
        }
    } catch (e) { console.error('❌ Valid Login: ERROR', e.message); }

    // Test 2: Invalid Email
    try {
        const invalidEmail = JSON.stringify({ email: 'not-an-email', password: 'password123' });
        const res2 = await makeRequest(invalidEmail);
        if (res2.status === 400 && res2.body.message.includes('Invalid email')) {
            console.log('✅ Invalid Email Validation: PASSED');
        } else {
            console.log('❌ Invalid Email Validation: FAILED', res2);
        }
    } catch (e) { console.error('❌ Invalid Email: ERROR', e.message); }

    // Test 3: Wrong Password
    try {
        const wrongPass = JSON.stringify({ email: 'user@example.com', password: 'wrongpassword' });
        const res3 = await makeRequest(wrongPass);
        if (res3.status === 401) {
            console.log('✅ Wrong Password: PASSED');
        } else {
            console.log('❌ Wrong Password: FAILED', res3);
        }
    } catch (e) { console.error('❌ Wrong Password: ERROR', e.message); }

    console.log('\nDone.');
}

// Wait for server to potentially start
setTimeout(runTests, 2000);
