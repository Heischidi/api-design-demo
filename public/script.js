const loginForm = document.getElementById('loginForm');
const submitBtn = document.getElementById('submitBtn');
const messageDiv = document.getElementById('message');
const loginCard = document.querySelector('.login-card');
const resultArea = document.getElementById('resultArea');
const tokenDisplay = document.getElementById('tokenDisplay');
const resetBtn = document.getElementById('resetBtn');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset state
    messageDiv.classList.add('hidden');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('/api/v1/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            handleSuccess(data);
        } else {
            handleError(data.message || 'Something went wrong');
        }
    } catch (err) {
        handleError('Network error. Is the server running?');
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
});

function handleSuccess(data) {
    // Hide login form
    loginCard.classList.add('hidden');

    // Show success area
    resultArea.classList.remove('hidden');
    tokenDisplay.textContent = data.data.token;
}

function handleError(msg) {
    messageDiv.textContent = msg;
    messageDiv.className = 'message error'; // Reset classes
}

resetBtn.addEventListener('click', () => {
    // Reset view
    resultArea.classList.add('hidden');
    loginCard.classList.remove('hidden');
    loginForm.reset();
    messageDiv.classList.add('hidden');
});
