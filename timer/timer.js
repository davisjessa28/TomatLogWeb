//Initialize timer and gongs
const timer = new easytimer.Timer();
const gong1 = new Howl({src: ['./sounds/gong1.mp3'], volume: 0.5});
const gong2 = new Howl({src: ['./sounds/gong2.mp3'], volume: 0.5});
const gong3 = new Howl({src: ['./sounds/gong3.mp3'], volume: 0.5});
const ticking = new Howl({src: ['./sounds/ticking.mp3'], volume: 0.5, loop: true});

//Set timer, state, and mute flags and hide inactive buttons
let timing = false;
let chimesMute = false;
let tickingMute = false;
let stopState = true;
let focusState = false;
let pauseState = false;
let breakState = false;
$('#resumeButton').hide();
$('#chimesUnmuteButton').hide();
$('#tickingUnmuteButton').hide();

//Start button
$('#startButton').click(function () {
    $(this).css('background-color', '#ffd633'); 
    timer.start({countdown: true, startValues: {minutes: 24, seconds: 59}});
    gong1.play();
    $('#startButton').hide();
    $('#resumeButton').show();
    if (!timing) {
        ticking.play();
        timing = true;
    }
});

//Resume button
$('#resumeButton').click(function () {
    timer.start({countdown: true, startValues: {minutes: 24, seconds: 59}});
    gong1.play();
    if (!timing) {
        ticking.play();
        timing = true;
    }
});

//Pause button
$('#pauseButton').click(function () {
    timer.pause();
    gong3.play();
    ticking.stop();
    timing = false;
});

//Reset button
$('#resetButton').click(function () {
    timer.reset({countdown: true, startValues: {minutes: 24, seconds: 59}});
    ticking.stop();
    gong1.play();
    ticking.play();
    timing = true;
});

//Update timer
timer.addEventListener('secondsUpdated', function (err) {
    if (timer.getTimeValues().minutes < 10) {
        $('.timeValues .minutes').html('0' + timer.getTimeValues().minutes);
    } else {
        $('.timeValues .minutes').html(timer.getTimeValues().minutes);
    }
    if (timer.getTimeValues().seconds < 10) {
        $('.timeValues .seconds').html('0' + timer.getTimeValues().seconds);
    } else {
        $('.timeValues .seconds').html(timer.getTimeValues().seconds);
    }
    if ((timer.getTimeValues().minutes == 0) && (timer.getTimeValues().seconds == 0)) {
        gong2.play();
        $('#startButton').show();
        $('#resumeButton').hide();
        if (timing) {
            ticking.stop();
        }
    }
});

//Start timer
timer.addEventListener('started', function (err) {
    $('.timeValues .minutes').html(timer.getTimeValues().minutes);
    $('.timeValues .seconds').html(timer.getTimeValues().seconds);
});

//Reset timer
timer.addEventListener('reset', function (err) {
    $('.timeValues .minutes').html(timer.getTimeValues().minutes);
    $('.timeValues .seconds').html(timer.getTimeValues().seconds);
});

//Volume up
$('#volUpButton').click(function() {
    let vol = gong1.volume();
    vol += 0.1;
    if (vol > 1) {
        vol = 1;
    }
    if (chimesMute == false) {
        gong1.volume(vol);
        gong2.volume(vol);
        gong3.volume(vol);
    }
    if (tickingMute == false) {
        ticking.volume(vol);
    }
});

//Volume down
$('#volDownButton').click(function() {
    let vol = gong1.volume();
    vol -= 0.1;
    if (vol < 0) {
        vol = 0;
    }
    if (chimesMute == false) {
        gong1.volume(vol);
        gong2.volume(vol);
        gong3.volume(vol);
    }
    if (tickingMute == false) {
        ticking.volume(vol);
    }
});

//Mute chimes
$('#chimesMuteButton').click(function() {
    let vol = 0;
    gong1.volume(vol);
    gong2.volume(vol);
    gong3.volume(vol);
    chimesMute = true;
    $('#chimesMuteButton').hide();
    $('#chimesUnmuteButton').show();
});

//Unmute chimes
$('#chimesUnmuteButton').click(function() {
    let vol = 0.5;
    gong1.volume(vol);
    gong2.volume(vol);
    gong3.volume(vol);
    chimesMute = false;
    $('#chimesMuteButton').show();
    $('#chimesUnmuteButton').hide();
});

//Mute ticking
$('#tickingMuteButton').click(function() {
    let vol = 0;
    ticking.volume(vol);
    tickingMute = true;
    $('#tickingMuteButton').hide();
    $('#tickingUnmuteButton').show();
});

//Unmute ticking
$('#tickingUnmuteButton').click(function() {
    let vol = 0.5;
    ticking.volume(vol);
    tickingMute = false;
    $('#tickingMuteButton').show();
    $('#tickingUnmuteButton').hide();
});
