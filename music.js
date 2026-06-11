const music = document.getElementById("bgMusic");

// Restore music when page loads
window.addEventListener("load", () => {
    const playing = localStorage.getItem("musicPlaying");
    const savedTrack = localStorage.getItem("musicTrack");

    if (music) {
        if (playing === "true" && savedTrack === music.src) {
            const savedTime =
                parseFloat(localStorage.getItem("musicTime")) || 0;
            music.currentTime = savedTime;
        }

        if (playing === "true") {
            music.play().catch(() => {});
        }
    }
});

// Save current position every second
setInterval(() => {
    if (music && !music.paused) {
        localStorage.setItem("musicTime", music.currentTime);
        localStorage.setItem("musicTrack", music.src);
        localStorage.setItem("musicPlaying", "true");
    }
}, 1000);

function playMusic() {
    if (music) {
        music.play();
        localStorage.setItem("musicPlaying", "true");
    }
}

function stopMusic() {
    if (music) {
        music.pause();
    }
    localStorage.removeItem("musicPlaying");
    localStorage.removeItem("musicTime");
    localStorage.removeItem("musicTrack");
}

window.saveMusic = function() {
    localStorage.setItem("musicPlaying", "true");
};