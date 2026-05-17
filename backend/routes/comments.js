const express = require('express');
const router = express.Router();

const allComments = [
    { id: 1, author: "Роман", text: "Чудовий додаток для вивчення кандзі! Особливо допомагає картка для 随分.", date: "15.05.2026" },
    { id: 2, author: "Дмитро", text: "Чи буде додано інтерактивну карту для відслідковування прогресу?", date: "16.05.2026" },
    { id: 3, author: "Аня", text: "Темна тема вночі — це просто спасіння для очей під час дедлайнів.", date: "17.05.2026" },
    { id: 4, author: "Викладач", text: "Гарна реалізація асинхронного завантаження шматків контенту.", date: "17.05.2026" },
    { id: 5, author: "Гість", text: "Чекаю на закічений сайт!", date: "17.05.2026" }
];

/**
 * @swagger
 * /api/comments:
 *   get:
 *     summary: Отримання коментарів порціями
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Номер порції даних
 *     responses:
 *       200:
 *         description: Повертає масив коментарів для поточної сторінки
 */
router.get('/', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = 2;
    
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    
    const paginatedComments = allComments.slice(startIndex, endIndex);
    const hasMore = endIndex < allComments.length;

    res.json({
        comments: paginatedComments,
        hasMore: hasMore
    });
});

module.exports = router;