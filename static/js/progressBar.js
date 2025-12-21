let startTime = null;
let duration = 5000;

document.addEventListener("DOMContentLoaded", function () {
    const progressBar = document.getElementById("progressBar");
    const progressContainer = document.getElementById("progressScreen");
    // const progressText = document.getElementById("progressText");


    function calculateProgress(timestamp) {

        if (!startTime) startTime = timestamp;

        const progressElapsed = timestamp - startTime;

        let progress = Math.min((progressElapsed / duration) * 100, 100);

        if (progressBar) progressBar.value = progress;
        if (progressText) progressText.innerHTML = `${Math.floor(progress)} %`;

        if (progress < 100) {
            requestAnimationFrame(calculateProgress);
        } else {
            if (progressContainer) progressContainer.style.display = "none";
        }
    }

    if (progressBar) {
        requestAnimationFrame(calculateProgress);
    }
});