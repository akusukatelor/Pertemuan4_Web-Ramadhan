document.addEventListener('DOMContentLoaded', function() {
    const btnSurprise = document.getElementById('btnSurprise');
    const thrModalElement = document.getElementById('thrModal');
    const myModal = new bootstrap.Modal(thrModalElement);

    btnSurprise.addEventListener('click', function() {
        myModal.show();
        launchConfetti();
    });

    function launchConfetti() {
        var duration = 4 * 1000;
        var end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.6 },
                colors: ['#ffcf5f', '#ffffff', '#1e1b4b']
            });
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.6 },
                colors: ['#ffcf5f', '#ffffff', '#1e1b4b']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
});