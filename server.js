const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Раздаем файлы из текущей папки
app.use(express.static(__dirname));

// API для теста
app.get('/api/test', (req, res) => {
    res.json({ message: 'Сервер работает!', status: 'ok' });
});

// Все запросы отправляем на index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Запуск сервера
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('🔥 Серийчик сервер запущен!');
    console.log(`📡 Откройте: http://localhost:${PORT}`);
    console.log(`🤖 API: http://localhost:${PORT}/api/test`);
});