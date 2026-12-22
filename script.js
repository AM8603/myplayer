
// Find HTML elements
let videoURL = document.getElementById("videoURL");
let playButton = document.getElementById("playButton");
let videoPlayer = document.getElementById("videoPlayer");
let message = document.getElementById("message");

// Listen for button click
playButton.addEventListener("click", function() {

    // Get the URL
    let url = videoURL.value.trim();

    // Extract the video ID
    let videoID = "";

    try {

        let myURL = new URL(url);

        // Normal YouTube URL
        if (myURL.hostname === "www.youtube.com" ||
            myURL.hostname === "youtube.com") {

            videoID = myURL.searchParams.get("v") || "";

            // YouTube embed URL
            if (myURL.pathname.startsWith("/embed/")) {
                videoID = myURL.pathname.split("/")[2];
            }

            // YouTube Shorts URL
            if (myURL.pathname.startsWith("/shorts/")) {
                videoID = myURL.pathname.split("/")[2];
            }

        }

        // Short YouTube URL
        else if (myURL.hostname === "youtu.be") {

            videoID = myURL.pathname.split("/")[1];

        }

        // Check video ID
        if (/^[a-zA-Z0-9_-]{11}$/.test(videoID)) {

            // Create embed URL
            videoPlayer.src =
                "https://www.youtube.com/embed/" + videoID;

            message.textContent = "Video loaded successfully!";

        } else {

            message.textContent = "Invalid YouTube URL!";

        }

    } catch (error) {

        message.textContent = "Please enter a valid URL!";

    }

});
