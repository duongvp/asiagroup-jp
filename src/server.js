// server.js
const app = require('./app');
const dotenv = require('dotenv');

// Load biến môi trường từ file .env
dotenv.config();

const PORT = process.env.PORT || 8000; // Sử dụng giá trị từ .env hoặc mặc định

app.listen(PORT, () => {
    console.log(`Server chạy trên cổng ${PORT}`);
});