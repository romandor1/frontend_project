const express = require('express');
const cors = require('cors');
const fs = require('fs');
const bcrypt = require('bcrypt');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
app.use(cors());
app.use(express.json());

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Kanji Visualizer REST API',
            version: '1.0.0',
            description: 'Документація API для лабораторної роботи',
        },
        servers: [{ url: 'http://localhost:5000' }],
    },
    apis: ['./routes/*.js', './server.js'], 
};
const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.use('/api/config', require('./routes/config'));
app.use('/api/kanji', require('./routes/kanji'));
app.use('/api/comments', require('./routes/comments'));

const USERS_FILE = path.join(__dirname, 'users.json');
const getUsers = () => {
    if (!fs.existsSync(USERS_FILE)) return [];
    return JSON.parse(fs.readFileSync(USERS_FILE));
};

app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    const users = getUsers();
    if (users.find(u => u.username === username)) return res.status(400).json({ error: 'Користувач існує' });
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, password: hashedPassword });
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    res.status(201).json({ message: 'Реєстрація успішна' });
});

app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const user = getUsers().find(u => u.username === username);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: 'Невірні дані' });
    }
    res.json({ message: 'Вхід успішний', username });
});

app.listen(5000, () => console.log('Бекенд та Swagger запущені на http://localhost:5000'));