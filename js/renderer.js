// ===== CALENDAR =====

function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    const timeString = now.toLocaleTimeString('en-US');
    
    document.getElementById('currentDate').textContent = dateString;
    document.getElementById('currentTime').textContent = timeString;
}

function generateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();
    
    calendarGrid.innerHTML = '';
    
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    daysOfWeek.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    for (let i = firstDay - 1; i >= 0; i--) {
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day other-month';
        dayCell.textContent = daysInPrevMonth - i;
        calendarGrid.appendChild(dayCell);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = day === today ? 'calendar-day today' : 'calendar-day';
        dayCell.textContent = day;
        calendarGrid.appendChild(dayCell);
    }
    
    const totalCells = calendarGrid.children.length;
    const remainingCells = 42 - totalCells;
    for (let day = 1; day <= remainingCells; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day other-month';
        dayCell.textContent = day;
        calendarGrid.appendChild(dayCell);
    }
}

generateCalendar();
updateDateTime();
setInterval(updateDateTime, 1000);

// ===== TASK MANAGER =====

let tasks = [];

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        
        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = task;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-delete';
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteTask(index);
        
        taskItem.appendChild(taskText);
        taskItem.appendChild(deleteBtn);
        taskList.appendChild(taskItem);
    });
}

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    
    if (taskText) {
        tasks.push(taskText);
        saveTasks();
        renderTasks();
        taskInput.value = '';
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

document.getElementById('addTaskBtn').addEventListener('click', addTask);
document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

loadTasks();

// ===== FOCUS TIMER =====

let timerInterval = null;
let totalSeconds = 0;
let initialSeconds = 0;
let isRunning = false;

function updateTimerDisplay() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = display;
}

function startTimer() {
    if (isRunning) return;
    
    if (totalSeconds === 0) {
        const minutes = parseInt(document.getElementById('minutesInput').value) || 25;
        totalSeconds = minutes * 60;
        initialSeconds = totalSeconds;
    }
    
    isRunning = true;
    
    timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateTimerDisplay();
        } else {
            pauseTimer();
            playNotificationSound();
            showTimerComplete();
        }
    }, 1000);
}

function pauseTimer() {
    isRunning = false;
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer() {
    pauseTimer();
    totalSeconds = 0;
    initialSeconds = 0;
    isRunning = false;
    updateTimerDisplay();
    
    const minutes = parseInt(document.getElementById('minutesInput').value) || 25;
    document.getElementById('timerDisplay').textContent = `${String(minutes).padStart(2, '0')}:00`;
}

function showTimerComplete() {
    const timerDisplay = document.getElementById('timerDisplay');
    timerDisplay.textContent = 'COMPLETE! 🎉';
    timerDisplay.style.animation = 'pulse 1s ease-in-out infinite';
    
    setTimeout(() => {
        timerDisplay.style.animation = '';
        resetTimer();
    }, 3000);
}

function playNotificationSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
        console.log('Audio notification not available');
    }
}

document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);

document.getElementById('minutesInput').addEventListener('input', (e) => {
    if (!isRunning && totalSeconds === 0) {
        const minutes = parseInt(e.target.value) || 25;
        document.getElementById('timerDisplay').textContent = `${String(minutes).padStart(2, '0')}:00`;
    }
});

updateTimerDisplay();

// ===== KEYBOARD SHORTCUTS =====

document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
        e.preventDefault();
        isRunning ? pauseTimer() : startTimer();
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        resetTimer();
    }
});

// ===== PULSE ANIMATION =====

const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
            box-shadow: 0 8px 24px rgba(65, 90, 119, 0.7);
        }
        50% {
            transform: scale(1.05);
            box-shadow: 0 12px 32px rgba(94, 143, 179, 0.9);
        }
    }
`;
document.head.appendChild(style);

console.log('Night Focus initialized! 🌙');
console.log('Shortcuts: Ctrl+Space (Start/Pause) | Ctrl+R (Reset)');

// ===== MUSIC PLAYER =====

const musicPlayer = document.getElementById('musicPlayer');

if (musicPlayer) {
    musicPlayer.addEventListener('error', (e) => {
        console.error('Video error:', e);
        musicPlayer.style.display = 'none';
        const container = musicPlayer.parentElement;
        container.innerHTML = `
            <div style="background: #1b2838; border-radius: 12px; padding: 40px; text-align: center; height: 400px; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                <div style="font-size: 3rem; margin-bottom: 20px;">⚠️</div>
                <div style="color: #7a9bb5; font-size: 1.1rem; margin-bottom: 10px;">Video non trovato!</div>
                <div style="color: #5e8fb3; font-size: 0.9rem; line-height: 1.5;">
                    Salva il video ENHYPEN come:<br>
                    <strong style="color: #7a9bb5;">assets/videos/enhypen.mp4</strong><br>
                    <span style="font-size: 0.8rem; margin-top: 10px; display: block;">Poi riavvia l'app</span>
                </div>
            </div>
        `;
    });

    musicPlayer.addEventListener('loadeddata', () => {
        console.log('✅ Video caricato con successo!');
    });
}
