const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/config:
 *   get:
 *     summary: Отримання динамічних налаштувань теми сайту залежно від часу
 *     responses:
 *       200:
 *         description: Повертає об'єкт із назвою теми та привітанням
 */
router.get('/', (req, res) => {
    const currentHour = new Date().getHours();
    const isNightMode = currentHour >= 20 || currentHour < 6;
    res.json({ 
        theme: isNightMode ? 'dark' : 'light',
        greeting: isNightMode ? 'Конбанва (Добрий вечір) 🌙' : 'Коннічіва (Добрий день) ☀️'
    });
});

module.exports = router;