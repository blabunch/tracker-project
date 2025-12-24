require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const statsRoutes = require('./routes/statsRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

app.use((req, res, next) => {
    console.log(` ЗАПИТ ПРИЙШОВ: ${req.method} ${req.url}`);
    next(); 
});

app.use(cors()); 
app.use(express.json()); 

app.use('/api/stats', statsRoutes);


const server = app.listen(PORT, () => {
    console.log(` Server is running on port ${PORT}`);
});

server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.error(' ПОМИЛКА: Порт 5000 вже зайнятий!');
    } else {
        console.error(' Помилка сервера:', e);
    }
});