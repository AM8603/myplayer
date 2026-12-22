
let video = document.getElementById("myVideo");

let playPauseBtn = document.getElementById("playPauseBtn");

let progressBar = document.getElementById("progressBar");

let currentTime = document.getElementById("currentTime");

let duration = document.getElementById("duration");

let volumeControl = document.getElementById("volumeControl");

let fullscreenBtn = document.getElementById("fullscreenBtn");

let videoWrapper = document.getElementById("videoWrapper");


// Format video time
function formatTime(seconds) {

    let minutes = Math.floor(seconds / 60);

    let remainingSeconds = Math.floor(seconds % 60);

    return minutes + ":" + String(remainingSeconds).padStart(2, "0");

}


// Play and pause
playPauseBtn.addEventListener("click", function() {

    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }

});


// Change button when playing
video.addEventListener("play", function() {

    playPauseBtn.textContent = "❚❚";

});


// Change button when paused
video.addEventListener("pause", function() {

    playPauseBtn.textContent = "▶";

});


// Get video duration
video.addEventListener("loadedmetadata", function() {

    duration.textContent = formatTime(video.duration);

});


// Update timeline while playing
video.addEventListener("timeupdate", function() {

    let percentage = (video.currentTime / video.duration) * 100;

    progressBar.value = percentage || 0;

    currentTime.textContent = formatTime(video.currentTime);

});


// Move through the video
progressBar.addEventListener("input", function() {

    video.currentTime = (progressBar.value / 100) * video.duration;

});


// Volume control
volumeControl.addEventListener("input", function() {

    video.volume = volumeControl.value;

});


// Fullscreen
fullscreenBtn.addEventListener("click", function() {

    if (!document.fullscreenElement) {

        videoWrapper.requestFullscreen();

    } else {

        document.exitFullscreen();

    }

});
