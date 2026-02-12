// Native fetch used


const BASE_URL = 'http://localhost:5000/api/auth';

async function testFlow() {
    const testEmail = `test_${Date.now()}@example.com`;

    console.log(`Testing with email: ${testEmail}`);

    // 1. Register
    console.log('1. Registering user...');
    try {
        const regRes = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: testEmail,
                password: 'password123',
                name: 'Test User',
                role: 'public'
            })
        });
        const regData = await regRes.json();
        console.log('Registration Response:', regRes.status, regData);

        if (!regRes.ok) return;
    } catch (e) {
        console.error('Registration failed:', e);
        return;
    }

    // 2. Request OTP
    console.log('\n2. Requesting OTP...');
    try {
        const otpRes = await fetch(`${BASE_URL}/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: testEmail })
        });
        const otpData = await otpRes.json();
        console.log('OTP Response:', otpRes.status, otpData);
    } catch (e) {
        console.error('OTP Request failed:', e);
    }
}

testFlow();
