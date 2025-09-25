// Authentication functions for NSTU Portal

// API Base URL - Update if your backend is on a different port
const API_BASE_URL = 'http://localhost:5000/api';

// Enhanced login function with backend API integration
async function login() {
    const userType = document.getElementById('userType').value;
    const userId = document.getElementById('userId').value.trim();
    const password = document.getElementById('password').value;

    if (!userId || !password) {
        showToast('Please enter both ID and password', 'error');
        return;
    }

    // Check for dummy password - only allow login with password "123"
    if (password !== '123') {
        showToast('Invalid password. Please use test credentials.', 'error');
        return;
    }

    // Show loading state
    const loginBtn = document.querySelector('button[onclick="login()"]');
    const originalText = loginBtn.innerHTML;
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    loginBtn.disabled = true;

    // Simulate successful login with dummy user data
    setTimeout(() => {
        // Create dummy user data based on user type
        let userName = 'Test User';
        let userTypeDisplay = 'Student';

        if (userType === 'teacher') {
            userName = 'Teacher User';
            userTypeDisplay = 'Teacher';
        } else if (userType === 'admin') {
            userName = 'Admin User';
            userTypeDisplay = 'Administrator';
        }

        // Store authentication data
        localStorage.setItem('token', 'dummy-token-123');
        localStorage.setItem('userData', JSON.stringify({
            id: userId,
            name: userName,
            user_type: userType,
            email: `${userId.toLowerCase()}@nstu.edu.bd`
        }));

        // Update UI
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('userInfo').style.display = 'block';
        document.getElementById('userName').textContent = userName;

        // Load appropriate dashboard
        if (userType === 'teacher') {
            loadDashboard('teacher');
        } else if (userType === 'admin') {
            loadDashboard('admin');
        } else {
            loadDashboard('student');
        }

        // Show success message
        showToast('Login successful with test credentials!', 'success');

        // Reset button state
        if (loginBtn) {
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt me-2"></i>Login';
            loginBtn.disabled = false;
        }
    }, 1000); // Simulate 1 second loading
}

function logout() {
    // Clear stored data
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    localStorage.removeItem('user');

    // Reset UI
    document.getElementById('loginSection').style.display = 'block';
    document.getElementById('dashboard-content').innerHTML = '';
    document.getElementById('userInfo').style.display = 'none';

    // Reset form
    document.getElementById('userId').value = '';
    document.getElementById('password').value = '';

    // Show logout message
    showToast('Logged out successfully', 'info');
}

// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
        try {
            const user = JSON.parse(userData);
            document.getElementById('loginSection').style.display = 'none';
            document.getElementById('userInfo').style.display = 'block';
            document.getElementById('userName').textContent = user.name;
            
            // Load appropriate dashboard
            if (user.user_type === 'teacher') {
                loadDashboard('teacher');
            } else if (user.user_type === 'admin') {
                loadDashboard('admin');
            } else {
                loadDashboard('student');
            }
        } catch (e) {
            console.error('Error parsing user data:', e);
            logout();
        }
    }
}

// Load dashboard based on user type
function loadDashboard(userType) {
    const dashboardContent = document.getElementById('dashboard-content');
    
    // Clear previous content
    dashboardContent.innerHTML = '';
    
    // Add dashboard content based on user type
    switch(userType) {
        case 'teacher':
            dashboardContent.innerHTML = `
                <div class="dashboard-header">
                    <h2>Teacher Dashboard</h2>
                    <p>Manage your classes and schedules</p>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">Class Schedule</h5>
                                <p class="card-text">View and manage your class schedule</p>
                                <a href="#" class="btn btn-nstu">View Schedule</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">Student Records</h5>
                                <p class="card-text">Access student information and grades</p>
                                <a href="#" class="btn btn-nstu">View Records</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">Bus Schedule</h5>
                                <p class="card-text">Check university bus schedules</p>
                                <a href="#" class="btn btn-nstu">View Schedule</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'admin':
            dashboardContent.innerHTML = `
                <div class="dashboard-header">
                    <h2>Administrator Dashboard</h2>
                    <p>Manage university resources and users</p>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">User Management</h5>
                                <p class="card-text">Manage system users and permissions</p>
                                <a href="#" class="btn btn-nstu">Manage Users</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">System Settings</h5>
                                <p class="card-text">Configure system preferences</p>
                                <a href="#" class="btn btn-nstu">Settings</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">Reports</h5>
                                <p class="card-text">Generate system reports and analytics</p>
                                <a href="#" class="btn btn-nstu">View Reports</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        default: // student
            dashboardContent.innerHTML = `
                <div class="dashboard-header">
                    <h2>Student Dashboard</h2>
                    <p>Welcome to your personalized dashboard</p>
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">Class Routine</h5>
                                <p class="card-text">View your class schedule</p>
                                <a href="#" class="btn btn-nstu">View Routine</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">Bus Schedule</h5>
                                <p class="card-text">Check university bus schedules</p>
                                <a href="#" class="btn btn-nstu">View Schedule</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5 class="card-title">Academic Resources</h5>
                                <p class="card-text">Access course materials and resources</p>
                                <a href="#" class="btn btn-nstu">View Resources</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="row mt-4">
                    <div class="col-12">
                        <div class="card">
                            <div class="card-header">
                                <h5>Today's Classes</h5>
                            </div>
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>Time</th>
                                                <th>Course</th>
                                                <th>Room</th>
                                                <th>Teacher</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>9:00 AM - 10:30 AM</td>
                                                <td>Data Structures</td>
                                                <td>Room 402</td>
                                                <td>Dr. Rahman</td>
                                            </tr>
                                            <tr>
                                                <td>11:00 AM - 12:30 PM</td>
                                                <td>Algorithms</td>
                                                <td>Room 305</td>
                                                <td>Prof. Ahmed</td>
                                            </tr>
                                            <tr>
                                                <td>2:00 PM - 3:30 PM</td>
                                                <td>Database Systems</td>
                                                <td>Lab 201</td>
                                                <td>Dr. Khan</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
    }
}

// Show toast notification
function showToast(message, type = 'info') {
    // Remove any existing toasts
    const existingToasts = document.querySelectorAll('.toast-container');
    existingToasts.forEach(toast => toast.remove());
    
    // Create toast container
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
    
    // Create toast element
    const toastEl = document.createElement('div');
    toastEl.className = `toast align-items-center text-white bg-${type} border-0`;
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');
    
    // Toast content
    toastEl.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    // Add to container and then to body
    toastContainer.appendChild(toastEl);
    document.body.appendChild(toastContainer);
    
    // Initialize and show toast
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
    
    // Remove toast from DOM after it's hidden
    toastEl.addEventListener('hidden.bs.toast', function() {
        toastContainer.remove();
    });
}

// Initialize when document is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkAuth();
    
    // Set focus to user ID field
    document.getElementById('userId').focus();
    
    // Handle Enter key press for login
    document.getElementById('password').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            login();
        }
    });
    
    // Optional: pre-fill with test credentials (for development only)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        // document.getElementById('userId').value = "2023-01-01-001";
        // document.getElementById('password').value = "password123";
    }
});