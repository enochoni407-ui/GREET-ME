document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const greetButton = document.getElementById('greetButton');
    const greetingMessage = document.getElementById('greetingMessage');

    greetButton.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name) {
            greetingMessage.textContent = `Hello, ${name}!`;
        } else {
            greetingMessage.textContent = 'Please enter your name.';
        }
    });
}); 