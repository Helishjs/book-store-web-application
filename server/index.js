const express = require('express');
const path = require('path');
const morgan = require('morgan');
const { engine } = require('express-handlebars');
const cors = require('cors');  // Import cors
const ConnectDb = require('./src/db/Db');
const app = express();
const port = 3001;

// Cấu hình CORS
app.use(cors({
  origin: 'http://localhost:3000', // Cho phép truy cập từ địa chỉ này
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Các phương thức được phép
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Middleware để xử lý dữ liệu body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());  // Để xử lý JSON request body

// Kết nối DB và các router
const router = require('./src/routers/index');
ConnectDb();

// Handlebars setup
// app.engine('handlebars', engine());
// app.set('view engine', 'handlebars');
// app.set('views', path.join(__dirname, 'src/resources/views'));

// Định tuyến
router(app);

// Lắng nghe server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
