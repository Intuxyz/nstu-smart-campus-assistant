// Function to load dashboard content
function loadDashboard(userType) {
    fetch('pages/dashboard.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('dashboard-content').innerHTML = data;
            
            // Initialize the dashboard based on user type
            if (userType === 'teacher') {
                document.getElementById('teacherEdit').style.display = 'block';
            } else {
                document.getElementById('teacherEdit').style.display = 'none';
            }
            
            // Initialize Bootstrap tabs
            const tabLinks = document.querySelectorAll('.nav-tabs .nav-link');
            tabLinks.forEach(tab => {
                tab.addEventListener('click', function(e) {
                    e.preventDefault();
                    const tabName = this.getAttribute('data-tab');
                    loadTabContent(tabName);
                });
            });
            
            // Load the default tab (routine)
            loadTabContent('routine');
        })
        .catch(error => console.error('Error loading dashboard:', error));
}

function loadTabContent(tabName) {
    // Set up event listeners for tab clicks
    const tabContents = {
        'schedule': () => {
            $('#schedule-content').html('<h5 class="mb-3">Today\'s Schedule</h5><div class="upcoming-classes p-3" id="todaysSchedule"><div class="text-center py-4 text-muted"><i class="fas fa-spinner fa-spin me-2"></i> Loading today\'s schedule...</div></div>');
            loadTodaysSchedule();
        },
        'assignments': () => {
            $('#assignments-content').html('<h5 class="mb-3">Assignments</h5><div class="list-group list-group-flush"><div class="list-group-item"><div class="d-flex justify-content-between"><div><h6 class="mb-1">Data Structures Assignment</h6><small class="text-muted">CSE 2101</small></div><div class="text-end"><span class="badge bg-danger">Tomorrow</span><div class="text-muted small">11:59 PM</div></div></div></div></div>');
        },
        'notices': () => {
            $('#notices-content').html('<h5 class="mb-3">Notices</h5><div class="list-group list-group-flush"><div class="list-group-item"><div class="announcement-item"><h6 class="mb-1">Midterm Exam Schedule</h6><p class="mb-1 small">The midterm exam schedule has been published.</p><div class="announcement-date">2 hours ago</div></div></div></div>');
        },
        'blood-donation': () => {
            $('#blood-donation-content').load('./blood-donation.html .container');
        },
        'buy-sell': () => {
            $('#buy-sell-content').load('./buy-sell.html .container');
        },
        'mess-finder': () => {
            $('#mess-finder-content').load('./mess-finder.html .container');
        },
        'tuition-manager': () => {
            $('#tuition-manager-content').load('./tuition.html .container');
        },
        'routine': initRoutine,
        'bus': initBus,
        'holiday': initHoliday,
        'alarm': initAlarm,
        'attendance': initAttendance,
        'grades': initGrades
    };

    // Clear the active class from all tabs
    const tabs = document.querySelectorAll('.nav-tabs .nav-link');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Add the active class to the current tab
    const currentTab = document.querySelector(`.nav-tabs .nav-link[data-tab="${tabName}"]`);
    currentTab.classList.add('active');

    // Show the content of the current tab
    const tabPanes = document.querySelectorAll('.tab-content .tab-pane');
    tabPanes.forEach(pane => pane.classList.remove('active', 'show'));
    const currentPane = document.querySelector(`.tab-content .tab-pane#${tabName}-content`);
    currentPane.classList.add('active', 'show');

    if (tabContents[tabName]) {
        tabContents[tabName]();
    } else {
        console.error(`Unknown tab: ${tabName}`);
    }
}

// Initialize routine tab
function initRoutine() {
    console.log('Routine tab initialized');
    // Add any routine-specific initialization here
}

// Initialize bus tab
function initBus() {
    console.log('Bus tab initialized');
    // Add any bus-specific initialization here
}

// Initialize holiday tab
function initHoliday() {
    console.log('Holiday tab initialized');
    // Add any holiday-specific initialization here
}

// Initialize alarm tab
function initAlarm() {
    console.log('Alarm tab initialized');
    // Add any alarm-specific initialization here
}

// Initialize attendance tab
function initAttendance() {
    console.log('Attendance tab initialized');
    // Add any attendance-specific initialization here
}

// Initialize grades tab
function initGrades() {
    console.log('Grades tab initialized');
    // Add any grades-specific initialization here
}