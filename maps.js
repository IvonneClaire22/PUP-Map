const marquee = document.getElementById("mymarq");
const audio = document.getElementById("pupaud");


audio.addEventListener("timeupdate", () => {
marquee.scrollTop = audio.currentTime / audio.duration * (marquee.scrollHeight - marquee.clientHeight);
});

audio.addEventListener("play", function() {
marquee.start();
});

audio.addEventListener("pause", function() {
marquee.stop();
});


audio.addEventListener("ended", function() {
marquee.stop();
});