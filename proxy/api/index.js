const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const API_KEY = process.env.MOONSHOT_API_KEY;
if (!API_KEY) throw new Error('Missing MOONSHOT_API_KEY');

app.post('/chat', async (req, res) => {
  try {
    const response = await axios.post('https://api.moonshot.cn/v1/chat/completions', req.body, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: '代理出错', detail: err.message });
  }
});

module.exports = app;
if (require.main === module) app.listen(3000, () => console.log('代理服务器运行在 http://localhost:3000'));
