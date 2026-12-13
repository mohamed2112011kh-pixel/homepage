document.addEventListener('DOMContentLoaded', function() {
    const greetButton = document.querySelector('#greet');

    if (greetButton) {
        greetButton.addEventListener('click', function() {
            document.querySelector('#message').textContent = 'Thanks for visiting!';
        });
    }
});
