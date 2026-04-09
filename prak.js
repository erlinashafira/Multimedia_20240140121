const video = document.querySelector("video");

video.addEventListener("play", function () {
    alert("RUDE akan di putar");
});

const elements = document.querySelectorAll("video, #video-yt, #audio, #image");

elements.forEach(el => {
    el.addEventListener("click", function () {
        el.style.transform = "scale(0.97)";
        setTimeout(() => {
            el.style.transform = "";
        }, 150);
    });
});

const img = document.querySelector("#image img");

img.addEventListener("click", function () {
    if (!document.fullscreenElement) {
        img.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});