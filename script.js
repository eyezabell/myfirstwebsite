document.addEventListener('DOMContentLoaded', function() {
    const nav = document.getElementById('main-nav');

    // Show nav when mouse is near the top of the page
    document.addEventListener('mousemove', function(e) {
        if (e.clientY < 60) { // Show when cursor is in the top 60 pixels
            nav.style.opacity = '1';
        } else {
            nav.style.opacity = '0';
        }
    });
});
