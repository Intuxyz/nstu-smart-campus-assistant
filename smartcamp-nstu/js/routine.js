// Initialize the page when DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set up teacher/admin view if applicable (read from shared user model)
    let role = 'student';
    try {
        if (window.app && app.user && (app.user.type || app.user.role)) {
            role = app.user.type || app.user.role;
        } else {
            const userData = JSON.parse(localStorage.getItem('userData') || localStorage.getItem('user') || 'null');
            if (userData) role = userData.type || userData.role || 'student';
        }
    } catch(_) {}
    if (role === 'teacher' || role === 'admin') {
        document.getElementById('teacherEdit')?.classList.remove('d-none');
    }
    
    // Set current day tab as active
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = new Date().getDay();
    
    // Only switch tabs if it's a weekday (0-4 = Sunday-Thursday)
    if (today >= 0 && today <= 4) { 
        const currentDay = days[today];
        const tabButton = document.getElementById(`${currentDay}-tab`);
        
        if (tabButton) {
            // Use Bootstrap's Tab API to properly switch tabs
            const tab = new bootstrap.Tab(tabButton);
            tab.show();
        }
    }
    
    // Load and display the routine
    loadRoutine();
    
    // Set up auto-refresh of current class highlighting
    highlightCurrentClass();
    setInterval(highlightCurrentClass, 60000);
});

// Function to load routine data
function loadRoutine() {
    // In a real application, this would fetch data from an API
    const sampleData = {
        monday: [
            { time: '09:00 AM - 10:30 AM', course: 'CSE 3101', name: 'Data Structures', teacher: 'Dr. Rahman', room: 'CSE-502' },
            { time: '11:00 AM - 12:30 PM', course: 'CSE 3102', name: 'Algorithms', teacher: 'Dr. Ahmed', room: 'CSE-503' },
            { time: '02:00 PM - 03:30 PM', course: 'CSE 3103', name: 'Database Systems', teacher: 'Dr. Khan', room: 'CSE-504' }
        ],
        tuesday: [
            { time: '09:00 AM - 10:30 AM', course: 'CSE 3104', name: 'Computer Networks', teacher: 'Dr. Alam', room: 'CSE-505' },
            { time: '11:00 AM - 12:30 PM', course: 'CSE 3105', name: 'Operating Systems', teacher: 'Dr. Hossain', room: 'CSE-506' }
        ],
        wednesday: [
            { time: '09:00 AM - 10:30 AM', course: 'CSE 3101', name: 'Data Structures Lab', teacher: 'Dr. Rahman', room: 'CSE-Lab-1' },
            { time: '11:00 AM - 12:30 PM', course: 'CSE 3103', name: 'Database Lab', teacher: 'Dr. Khan', room: 'CSE-Lab-2' }
        ],
        thursday: [
            { time: '09:00 AM - 10:30 AM', course: 'CSE 3102', name: 'Algorithms', teacher: 'Dr. Ahmed', room: 'CSE-503' },
            { time: '02:00 PM - 03:30 PM', course: 'CSE 3104', name: 'Computer Networks Lab', teacher: 'Dr. Alam', room: 'CSE-Lab-3' }
        ],
        friday: [
            { time: '09:00 AM - 10:30 AM', course: 'CSE 3105', name: 'Operating Systems Lab', teacher: 'Dr. Hossain', room: 'CSE-Lab-1' },
            { time: '11:00 AM - 12:30 PM', course: 'CSE 3106', name: 'Software Engineering', teacher: 'Dr. Karim', room: 'CSE-507' }
        ]
    };

    // Populate each day's routine
    Object.keys(sampleData).forEach(day => {
        const dayElement = document.getElementById(`${day}Routine`);
        if (dayElement) {
            dayElement.innerHTML = sampleData[day].map(classItem => `
                <tr class="${isCurrentClass(classItem.time) ? 'current-class' : ''}">
                    <td class="time-slot">${classItem.time}</td>
                    <td>
                        <span class="course-code">${classItem.course}</span>
                        <div class="text-muted small">${classItem.name}</div>
                    </td>
                    <td class="teacher-name">${classItem.teacher}</td>
                    <td><span class="room-badge">${classItem.room}</span></td>
                </tr>
            `).join('') || '<tr><td colspan="4" class="text-center py-4 text-muted">No classes scheduled</td></tr>';
        }
    });
    
    // Use global toast from shared.js
    if (typeof window.showToast === 'function') {
        window.showToast('Routine loaded successfully', 'success');
    }
}

// Function to highlight the current class
function highlightCurrentClass() {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    // Remove previous highlights
    document.querySelectorAll('.current-class').forEach(el => {
        el.classList.remove('current-class');
    });

    // Find and highlight current class
    document.querySelectorAll('.time-slot').forEach(slot => {
        const timeText = slot.textContent.trim();
        const [startTime, endTime] = timeText.split(' - ');
        const start = convertTimeToMinutes(startTime);
        const end = convertTimeToMinutes(endTime);

        if (currentTime >= start && currentTime <= end) {
            const row = slot.closest('tr');
            if (row) {
                row.classList.add('current-class');
                // Scroll to current class if it's the active tab
                const activeTab = document.querySelector('.tab-pane.active');
                if (activeTab && activeTab.contains(row)) {
                    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        }
    });
}

// Helper function to convert time string to minutes since midnight
function convertTimeToMinutes(timeStr) {
    if (!timeStr) return 0;
    
    const [time, period] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    
    if (period === 'PM' && hours < 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    
    return hours * 60 + minutes;
}

// Helper function to check if current time falls within a class time
function isCurrentClass(timeString) {
    if (!timeString) return false;
    
    const now = new Date();
    const [timeRange] = timeString.split(' - ');
    const [time, period] = timeRange.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    
    // Convert to 24-hour format
    if (period === 'PM' && hours < 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    
    // Create date object for class start time (today)
    const classTime = new Date();
    classTime.setHours(hours, minutes, 0, 0);
    
    // Check if current time is within 15 minutes before or 2 hours after class start
    const fifteenMinutesBefore = new Date(classTime.getTime() - 15 * 60000);
    const twoHoursAfter = new Date(classTime.getTime() + 120 * 60000);
    
    return now >= fifteenMinutesBefore && now <= twoHoursAfter;
}

// No local showToast; use shared.js implementation

function saveClassSchedule() {
    // In a real app, this would save to the database
    if (typeof window.showToast === 'function') {
        window.showToast('Schedule updated successfully!', 'success');
    }
    
    // Close the modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    if (modal) {
        modal.hide();
    }
    
    // Reload the routine after a short delay
    setTimeout(() => {
        loadRoutine();
    }, 500);
}

// No local logout; use shared.js logout()

// Make functions available globally
window.loadRoutine = loadRoutine;
window.saveClassSchedule = saveClassSchedule;
