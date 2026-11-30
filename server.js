express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// 讀取 .env 檔案中的環境變數
dotenv.config();

const app = express();
const PORT = 8000;

// 中間件設定
app.use(cors());
app.use(express.json());

// 靜態檔案託管
app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
    console.log(`=================================`);
    console.log(`🚀 Localhost server running at:`);
    console.log(`👉 http://localhost:${PORT}`);
    console.log(`=================================`);
});