document.addEventListener('DOMContentLoaded', () => {
    // Tab Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(btn.dataset.target).classList.add('active');
        });
    });

    // Timer Logic
    let isRunning = false;
    let isBreak = false;
    const WORK_TIME = 20 * 60; // 20 minutes
    const BREAK_TIME = 20; // 20 seconds
    let timeLeft = WORK_TIME;
    let timerId = null;

    const timeDisplay = document.getElementById('time-display');
    const startBtn = document.getElementById('start-btn');
    const resetBtn = document.getElementById('reset-btn');
    const notifyToggle = document.getElementById('notify-toggle');
    const ruleDesc = document.querySelector('.rule-desc');
    const title = document.querySelector('h2');
    
    // Progress Ring Logic
    const circle = document.querySelector('.progress-ring__circle');
    // We calculate radius dynamically based on current attribute to support responsive SVG
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = 0;

    function setProgress(percent) {
        const offset = circumference - percent / 100 * circumference;
        circle.style.strokeDashoffset = offset;
    }

    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const totalTime = isBreak ? BREAK_TIME : WORK_TIME;
        const percent = ((totalTime - timeLeft) / totalTime) * 100;
        setProgress(percent);
        
        // Update document title
        document.title = `${timeDisplay.textContent} - Eyestress`;
    }

    function showNotification(message) {
        if (notifyToggle.checked && "Notification" in window && Notification.permission === 'granted') {
            new Notification("Eyestress Alert", {
                body: message,
                icon: "👁️" // Fallback icon
            });
        }
    }

    function toggleTimer() {
        if (isRunning) {
            clearInterval(timerId);
            startBtn.textContent = 'Resume';
            isRunning = false;
        } else {
            startBtn.textContent = 'Pause';
            isRunning = true;
            timerId = setInterval(() => {
                timeLeft--;
                updateDisplay();

                if (timeLeft < 0) {
                    clearInterval(timerId);
                    
                    if (isBreak) {
                        // Break over, back to work
                        isBreak = false;
                        timeLeft = WORK_TIME;
                        title.textContent = "20-20-20 Rule";
                        ruleDesc.textContent = "Every 20 minutes, look at something 20 feet away for 20 seconds.";
                        showNotification("Break is over! Back to focus.");
                        circle.style.stroke = "#ffb480";
                    } else {
                        // Work over, time for break
                        isBreak = true;
                        timeLeft = BREAK_TIME;
                        title.textContent = "Look Away!";
                        ruleDesc.textContent = "Look at an object 20 feet away.";
                        showNotification("Time to rest your eyes! Look 20 feet away for 20 seconds.");
                        circle.style.stroke = "#ff8c42";
                    }
                    
                    updateDisplay();
                    // Automatically start next phase
                    toggleTimer();
                }
            }, 1000);
        }
    }

    function resetTimer() {
        clearInterval(timerId);
        isRunning = false;
        isBreak = false;
        timeLeft = WORK_TIME;
        startBtn.textContent = 'Start Session';
        title.textContent = "20-20-20 Rule";
        ruleDesc.textContent = "Every 20 minutes, look at something 20 feet away for 20 seconds.";
        circle.style.stroke = "#ffb480";
        updateDisplay();
        document.title = "Eyestress - Eye Care & Relaxation";
    }

    startBtn.addEventListener('click', toggleTimer);
    resetBtn.addEventListener('click', resetTimer);

    // Notification Permission
    notifyToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            if (!("Notification" in window)) {
                alert("This browser does not support desktop notification");
                e.target.checked = false;
            } else if (Notification.permission !== "denied" && Notification.permission !== "granted") {
                Notification.requestPermission().then(function (permission) {
                    if (permission !== "granted") {
                        e.target.checked = false;
                    }
                });
            } else if (Notification.permission === "denied") {
                alert("Notifications are blocked by your browser settings.");
                e.target.checked = false;
            }
        }
    });

    // Initial Display
    updateDisplay();

    // Workouts Logic
    const workoutBtns = document.querySelectorAll('.workout-btn');
    const workoutPlaceholder = document.querySelector('.workout-placeholder');
    const workoutDot = document.getElementById('workout-dot');
    const workoutInstruction = document.getElementById('workout-instruction');

    const workoutDetails = {
        'figure-8': {
            animClass: 'anim-figure8',
            instruction: 'Follow the dot with your eyes without moving your head.'
        },
        'near-far': {
            animClass: 'anim-nearfar',
            instruction: 'Focus on the dot as it moves away, then as it comes close.'
        }
    };

    workoutBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.type;
            
            // Reset state
            workoutBtns.forEach(b => b.classList.remove('primary-btn'));
            workoutBtns.forEach(b => b.classList.add('secondary-btn'));
            btn.classList.remove('secondary-btn');
            btn.classList.add('primary-btn');

            workoutPlaceholder.style.display = 'none';
            workoutDot.className = 'dot'; // Reset classes
            
            // Add new animation class
            workoutDot.classList.add(workoutDetails[type].animClass);
            
            // Show instruction
            workoutInstruction.textContent = workoutDetails[type].instruction;
            workoutInstruction.style.opacity = '1';
        });
    });
});
