
let video = document.getElementById("myVideo");

let playPauseBtn = document.getElementById("playPauseBtn");

let progressBar = document.getElementById("progressBar");

let currentTime = document.getElementById("currentTime");

let duration = document.getElementById("duration");

let volumeControl = document.getElementById("volumeControl");

let fullscreenBtn = document.getElementById("fullscreenBtn");

let videoWrapper = document.getElementById("videoWrapper");
let bigPlayBtn = document.getElementById("bigPlayBtn");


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
// Click the video to play or pause
video.addEventListener("click", function() {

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
// Centre play button
bigPlayBtn.addEventListener("click", function() {

    video.play();

});

// Hide centre button when video plays
video.addEventListener("play", function() {

    bigPlayBtn.style.display = "none";

});

// Show centre button when video pauses
video.addEventListener("pause", function() {

    bigPlayBtn.style.display = "flex";

});

// Show centre button when video ends
video.addEventListener("ended", function() {

    bigPlayBtn.style.display = "flex";

});


// SETTINGS MENU

let settingsBtn = document.getElementById("settingsBtn");
let settingsMenu = document.getElementById("settingsMenu");

settingsBtn.addEventListener("click", function() {

    settingsMenu.classList.toggle("show");

});


// PLAYBACK SPEED

let speedControl = document.getElementById("speedControl");

speedControl.addEventListener("change", function() {

    video.playbackRate = Number(speedControl.value);

});


// PICTURE IN PICTURE

let pipBtn = document.getElementById("pipBtn");

pipBtn.addEventListener("click", async function() {

    try {

        if (document.pictureInPictureElement) {

            await document.exitPictureInPicture();

        } else if (document.pictureInPictureEnabled) {

            await video.requestPictureInPicture();

        } else {

            alert("Picture-in-Picture is not supported by this browser.");

        }

    } catch (error) {

        alert("Picture-in-Picture could not be started.");

    }

});


// CAPTIONS

let captionsBtn = document.getElementById("captionsBtn");

let captionTrack = document.getElementById("captionTrack");

captionsBtn.addEventListener("click", function() {

    let subtitles = captionTrack.track;

    if (subtitles.mode === "showing") {

        subtitles.mode = "disabled";

        captionsBtn.textContent = "Turn Captions On";

    } else {

        subtitles.mode = "showing";

        captionsBtn.textContent = "Turn Captions Off";

    }

});

// DOWNLOAD VIDEO

let downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", async function() {

    try {

        downloadBtn.textContent = "Preparing download...";

        let response = await fetch("sample.mp4");

        if (!response.ok) {
            throw new Error("Video could not be loaded");
        }

        let videoBlob = await response.blob();

        let videoURL = URL.createObjectURL(videoBlob);

        let downloadLink = document.createElement("a");

        downloadLink.href = videoURL;
        downloadLink.download = "MyVideo.mp4";

        document.body.appendChild(downloadLink);

        downloadLink.click();

        downloadLink.remove();

        URL.revokeObjectURL(videoURL);

        downloadBtn.textContent = "⬇ Download Video";

    } catch (error) {

        downloadBtn.textContent = "⬇ Download Video";

        alert("Download failed. Please check the video file.");

        console.error(error);

    }

});
