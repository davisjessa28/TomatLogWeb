//Initialize timers
let timer = new easytimer.Timer();
let shortBreak = new easytimer.Timer();
let longBreak = new easytimer.Timer();

//Initialize audio
const gong1 = new Howl({src: ['./sounds/gong1.mp3'], volume: 0.5});
const gong2 = new Howl({src: ['./sounds/gong2.mp3'], volume: 0.5});
const gong3 = new Howl({src: ['./sounds/gong3.mp3'], volume: 0.5});
const ticking = new Howl({src: ['./sounds/ticking.mp3'], volume: 0.5, loop: true});

//Set variables
let timerState = 'stop';
let chimesMute = false;
let tickingMute = false;
let pomodoros = 0;
let volume = 0.5;
const mute = 0;

//TODO: remove checkbox from timer current task field (or maybe leave it?). Instead, populate field with text from the to-do list
//If no current task, the 'list item here' text should be clickable and will create the first item on the list.
//When a pomodoro completes, log it in 'sessions' and continue until checkbox shows complete

//Set timer state and hide inactive mute buttons
stopState();
$('#chimesUnmuteButton').hide();
$('#tickingUnmuteButton').hide();

//Resets pomodoro counter
function resetPomodoros() {
    pomodoros = 0;
    $('.pomodoros').html(pomodoros);
}

//Sets pomodoro counter
function setPomodoros() {
    $('.pomodoros').empty();
    for (let i = 0; i < pomodoros; i++) {
        function appendPomodoro() {
            $('.pomodoros').append('<img class="tomato" src="/images/tomato.png"></img>');
        }
        appendPomodoro();
    }
}


/*
 *Timer states
 */
//Sets view and timer for break
function breakState() {
    $(document.body).css('background-color', '#ffd633');
    $('.stopLogo').hide();
    $('.focusLogo').hide();
    $('.breakLogo').show();
    $('#startButton').show();
    $('#resumeButton').hide();
    gong2.play();
    ticking.stop();
    timerState = 'break';

    //Set appropriate break timer
    if (pomodoros < 4) {
        shortBreak.start({countdown: true, startValues: {minutes: 4, seconds: 59}});
    }
    else {
        activeTimer = longBreak;
        longBreak.start({countdown: true, startValues: {minutes: 29, seconds: 59}});
    }
}

//Sets focus view and timer
function focusState() {
    $(document.body).css('background-color', '#77b300');
    $('.stopLogo').hide();
    $('.focusLogo').show();
    $('.breakLogo').hide();
    $('#startButton').hide();
    $('#resumeButton').show();
    timer.start({countdown: true, startValues: {minutes: 24, seconds: 59}});
    gong1.play();
    ticking.play();
    timerState = 'focus';

    //Reset pomodoro set after 4th break
    if (pomodoros == 4) {
        pomodoros = 0;
    }
}

//Sets view and timer for pause
function pauseState() {
    $(document.body).css('background-color', '#ffd633');
    $('.stopLogo').hide();
    $('.focusLogo').hide();
    $('.breakLogo').show();
    timer.pause();
    gong3.play();
    ticking.stop();
    timerState = 'pause';
}

//Sets view and timer for reset
function resetState() {
    $(document.body).css('background-color', '#77b300');
    $('.stopLogo').hide();
    $('.focusLogo').show();
    $('.breakLogo').hide();
    $('#startButton').hide();
    $('#resumeButton').show();
    timer.reset({countdown: true, startValues: {minutes: 24, seconds: 59}});
    gong1.play();
    ticking.stop();
    ticking.play();
    timerState = 'focus';
}

//Sets stop view and timer
function stopState() {
    $(document.body).css('background-color', 'cc2900');
    $('.stopLogo').show();
    $('.focusLogo').hide();
    $('.breakLogo').hide();
    $('#startButton').show();
    $('#resumeButton').hide();
    timerState = 'stop';
}


/*
 *Timer controls
 */
//Start button
$('#startButton').click(function () {
    if (timerState == 'stop') {
        focusState();
    }
});

//Resume button
$('#resumeButton').click(function () {
    if (timerState == 'pause') {
        focusState();
    }
});

//Pause button
$('#pauseButton').click(function () {
    if (timerState == 'focus') {
        pauseState();
    }
});

//Reset button
$('#resetButton').click(function () {
    if (timerState == 'focus' || timerState == 'pause') {
        resetState();
    }
});

//Reset Pomodoro counter button
$('#clearPomodorosButton').click(function() {
    resetPomodoros();
});


/*
 *Timer functions
 */
//Update timer
function updateTimer() {
    if (timer.getTimeValues().minutes < 10) {
        //Pad with leading 0 if less than 10
        $('.timeValues .minutes').html('0' + timer.getTimeValues().minutes);
    } else {
        $('.timeValues .minutes').html(timer.getTimeValues().minutes);
    }
    if (timer.getTimeValues().seconds < 10) {
        //Pad with leading 0 if less than 10
        $('.timeValues .seconds').html('0' + timer.getTimeValues().seconds);
    } else {
        $('.timeValues .seconds').html(timer.getTimeValues().seconds);
    }
}

//Start timer
timer.addEventListener('started', function (err) {
    updateTimer();
});

//Reset timer
timer.addEventListener('reset', function (err) {
    updateTimer();
});

//Manages timer sequence
timer.addEventListener('secondsUpdated', function (err) {
    updateTimer();
    if ((timer.getTimeValues().minutes == 0) && (timer.getTimeValues().seconds == 0)) {
        //Increment Pomodoro counter and trigger break
        if (timerState == 'focus') {
            pomodoros++;
            setPomodoros();
            breakState();
        }
    }
});

//Update shortBreak
function updateShortBreak() {
    if (shortBreak.getTimeValues().minutes < 10) {
        //Pad with leading 0 if less than 10
        $('.timeValues .minutes').html('0' + shortBreak.getTimeValues().minutes);
    } else {
        $('.timeValues .minutes').html(shortBreak.getTimeValues().minutes);
    }
    if (shortBreak.getTimeValues().seconds < 10) {
        //Pad with leading 0 if less than 10
        $('.timeValues .seconds').html('0' + shortBreak.getTimeValues().seconds);
    } else {
        $('.timeValues .seconds').html(shortBreak.getTimeValues().seconds);
    }
}

//Start shortBreak
shortBreak.addEventListener('started', function (err) {
    updateShortBreak();
});

//Reset shortBreak
shortBreak.addEventListener('reset', function (err) {
    updateShortBreak();
});

//Manages shortBreak sequence
shortBreak.addEventListener('secondsUpdated', function (err) {
    updateShortBreak();
    if ((shortBreak.getTimeValues().minutes == 0) && (shortBreak.getTimeValues().seconds == 0)) {
        //Reset to stop state when break is finished
        if (timerState == 'break') {
            stopState();
        }
    }
});

//Update longBreak
function updateLongBreak() {
    if (longBreak.getTimeValues().minutes < 10) {
        //Pad with leading 0 if less than 10
        $('.timeValues .minutes').html('0' + longBreak.getTimeValues().minutes);
    } else {
        $('.timeValues .minutes').html(longBreak.getTimeValues().minutes);
    }
    if (longBreak.getTimeValues().seconds < 10) {
        //Pad with leading 0 if less than 10
        $('.timeValues .seconds').html('0' + longBreak.getTimeValues().seconds);
    } else {
        $('.timeValues .seconds').html(longBreak.getTimeValues().seconds);
    }
}

//Start longBreak
longBreak.addEventListener('started', function (err) {
    updateLongBreak();
});

//Reset longBreak
longBreak.addEventListener('reset', function (err) {
    updateLongBreak();
});

//Manages longBreak sequence
longBreak.addEventListener('secondsUpdated', function (err) {
    updateLongBreak();
    if ((longBreak.getTimeValues().minutes == 0) && (longBreak.getTimeValues().seconds == 0)) {
        //Reset to stop state when break is finished and clear Pomodoros
        if (timerState == 'break') {
            resetPomodoros();
            stopState();
        }
    }
});


/*
 *Audio controls
 */
//Sets volume display
function updateVolumeDisplay(volume) {
    $('#volumeDisplay').html(Math.round(volume));
}

//Volume up
$('#volUpButton').click(function() {
    volume += 0.1;
    if (volume > 1.1) {
        volume = 1.1;
    }
    if (!chimesMute) {
        gong1.volume(volume);
        gong2.volume(volume);
        gong3.volume(volume);
    }
    if (!tickingMute) {
        ticking.volume(volume);
    }
    let vol = volume * 10;
    updateVolumeDisplay(vol);
});

//Volume down
$('#volDownButton').click(function() {
    volume -= 0.1;
    if (volume < 0) {
        volume = 0;
    }
    if (!chimesMute) {
        gong1.volume(volume);
        gong2.volume(volume);
        gong3.volume(volume);
    }
    if (!tickingMute) {
        ticking.volume(volume);
    }
    let vol = volume * 10;
    updateVolumeDisplay(vol);
});

//Mute chimes
$('#chimesMuteButton').click(function() {
    gong1.volume(mute);
    gong2.volume(mute);
    gong3.volume(mute);
    chimesMute = true;
    $('#chimesMuteButton').hide();
    $('#chimesUnmuteButton').show();
});

//Unmute chimes
$('#chimesUnmuteButton').click(function() {
    gong1.volume(volume);
    gong2.volume(volume);
    gong3.volume(volume);
    chimesMute = false;
    $('#chimesMuteButton').show();
    $('#chimesUnmuteButton').hide();
});

//Mute ticking
$('#tickingMuteButton').click(function() {
    ticking.volume(mute);
    tickingMute = true;
    $('#tickingMuteButton').hide();
    $('#tickingUnmuteButton').show();
});

//Unmute ticking
$('#tickingUnmuteButton').click(function() {
    ticking.volume(volume);
    tickingMute = false;
    $('#tickingMuteButton').show();
    $('#tickingUnmuteButton').hide();
});

/*
 *Current task checkbox
 */
//Sets input field to strikethrough when checked
//TODO: modify css classes to only strikethrough this task and/or task specified on to-do list when completed
$(document).ready(function() {
    $('#complete').change(function() {
        if (this.checked == true) {
            $('.task').css('text-decoration', 'line-through');
            window.alert('If you have finished your Pomodoro early, you can do a review/recap or work on other personal items until your break begins.')
        }
        if (this.checked != true) {
            $('.task').css('text-decoration', 'none');
        }
    });
});
