// Наперед задані дані для перевірки (вимога лабораторної)
const validUsername = "student";
const validPassword = "kanji2026";

// Отримання посилань на елементи DOM
const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const messageBox = document.getElementById('message-box');

/**
 * ПОДІЯ 1: Втрата фокусу (blur)
 * Виконується, коли користувач клікає поза полем вводу логіну.
 */
usernameInput.addEventListener('blur', function() {
    const enteredUsername = usernameInput.value.trim();
    
    // Проста перевірка формату (наприклад, чи поле не порожнє)
    if (enteredUsername === "") {
        showMessage("Логін не може бути порожнім!", "error");
        usernameInput.style.borderColor = "red";
    } else if (enteredUsername.length < 3) {
        showMessage("Логін має містити щонайменше 3 символи.", "warning");
        usernameInput.style.borderColor = "orange";
    } else {
        // Очищення повідомлення, якщо все добре
        messageBox.className = "message-hidden";
        usernameInput.style.borderColor = "#ccc";
    }
});

/**
 * ПОДІЯ 2: Відправка форми (submit)
 * Виконується при натисканні на кнопку "УВІЙТИ" або клавішу Enter.
 */
loginForm.addEventListener('submit', function(event) {
    // Зупиняємо стандартну поведінку форми (перезавантаження сторінки)
    event.preventDefault(); 

    // Зчитуємо дані з полів вводу
    const enteredUsername = usernameInput.value.trim();
    const enteredPassword = passwordInput.value;

    // Порівнюємо з наперед заданими значеннями
    if (enteredUsername === validUsername && enteredPassword === validPassword) {
        // Модифікація сторінки: успішний вхід
        showMessage(`Вітаємо, ${enteredUsername}! Авторизація успішна.`, "success");
        loginForm.reset(); // Очищуємо форму
        
        // Тут в майбутньому можна додати window.location.href = 'profile.html';
    } else {
        // Модифікація сторінки: помилка
        showMessage("Невірний логін або пароль. Спробуйте ще раз.", "error");
    }
});

/**
 * Допоміжна функція для виведення динамічних повідомлень
 * Модифікує DOM, змінюючи текст та класи елемента.
 */
function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = `message-box ${type}`;
}