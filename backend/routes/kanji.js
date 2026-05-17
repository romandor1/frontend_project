const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/kanji:
 *   get:
 *     summary: Отримання списку кандзі для словника
 *     responses:
 *       200:
 *         description: Успішно повернуто масив кандзі
 */
router.get('/', (req, res) => {
    const kanjiList = [
        { id: 1, character: "随分", reading: "ずいぶん (zuibun)", meaning: "надзвичайно, досить-таки", level: "N3" },
        { id: 2, character: "気", reading: "き (ki)", meaning: "дух, настрій, енергія", level: "N5" },
        { id: 3, character: "情", reading: "じょう (jō)", meaning: "почуття, емоції, обставини", level: "N3" }
    ];
    res.json(kanjiList);
});

module.exports = router;