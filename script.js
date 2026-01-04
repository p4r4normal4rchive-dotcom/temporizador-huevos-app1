let interval;
let totalSeconds;
let remainingSeconds;

document.getElementById('blando').addEventListener('click', () => startTimer(5 * 60, 'blando'));
document.getElementById('medio').addEventListener('click', () => startTimer(8 * 60, 'medio'));
document.getElementById('duro').addEventListener('click', () => startTimer(11 * 60, 'duro'));

document.getElementById('cancel').addEventListener('click', cancelTimer);
document.getElementById('reset').addEventListener('click', resetApp);

function startTimer(seconds, type) {
    totalSeconds = seconds;
    remainingSeconds = seconds;
    document.querySelector('.opciones').classList.add('hidden');
    document.getElementById('timer-display').classList.remove('hidden');
    document.getElementById('status').textContent = `Cociendo huevo ${type}...`;
    updateDisplay();
    interval = setInterval(() => {
        remainingSeconds--;
        updateDisplay();
        if (remainingSeconds <= 0) {
            clearInterval(interval);
            finishTimer();
        }
    }, 1000);
}

function updateDisplay() {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    document.getElementById('time-left').textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    const progress = ((totalSeconds - remainingSeconds) / totalSeconds) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
}

function cancelTimer() {
    clearInterval(interval);
    resetApp();
}

function finishTimer() {
    document.getElementById('timer-display').classList.add('hidden');
    document.getElementById('finished').classList.remove('hidden');
}

function resetApp() {
    clearInterval(interval);
    document.querySelector('.opciones').classList.remove('hidden');
    document.getElementById('timer-display').classList.add('hidden');
    document.getElementById('finished').classList.add('hidden');
    document.getElementById('progress-fill').style.width = '0%';
}