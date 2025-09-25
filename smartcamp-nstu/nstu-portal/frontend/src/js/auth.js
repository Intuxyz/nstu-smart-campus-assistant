// This file contains JavaScript functions for handling user authentication on the frontend, including sending login requests and handling responses.

const login = async () => {
    const userId = document.getElementById('userId').value.trim();
    const password = document.getElementById('password').value;
    const userType = document.getElementById('userType').value;

    if (!userId || !password) {
        alert('Please enter both ID and password');
        return;
    }

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId, password, userType }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            alert(errorData.message || 'Login failed. Please try again.');
            return;
        }

        const data = await response.json();
        localStorage.setItem('userData', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);

        // Redirect to dashboard
        window.location.href = 'pages/dashboard.html';
    } catch (error) {
        console.error('Error during login:', error);
        alert('An error occurred. Please try again later.');
    }
};

const logout = () => {
    localStorage.removeItem('userData');
    localStorage.removeItem('token');
    window.location.href = '/';
};

// Check authentication status on page load
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('userId').focus();

    document.getElementById('password').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            login();
        }
    });
});