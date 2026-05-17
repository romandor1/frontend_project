
const validUsername = "student";
const validPassword = "kanji2026";

const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const messageBox = document.getElementById('message-box');

usernameInput.addEventListener('blur', function() {
    const enteredUsername = usernameInput.value.trim();
    
    if (enteredUsername === "") {
        showMessage("Логін не може бути порожнім!", "error");
        usernameInput.style.borderColor = "red";
    } else if (enteredUsername.length < 3) {
        showMessage("Логін має містити щонайменше 3 символи.", "warning");
        usernameInput.style.borderColor = "orange";
    } else {
        messageBox.className = "message-hidden";
        usernameInput.style.borderColor = "#ccc";
    }
});


loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const enteredUsername = usernameInput.value.trim();
    const enteredPassword = passwordInput.value;

    if (enteredUsername === validUsername && enteredPassword === validPassword) {
        showMessage(`Вітаємо, ${enteredUsername}! Авторизація успішна.`, "success");
        loginForm.reset();
        
    } else {
        showMessage("Невірний логін або пароль. Спробуйте ще раз.", "error");
    }
});

function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = `message-box ${type}`;
}