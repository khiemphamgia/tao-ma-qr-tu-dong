const express = require('express');
const QRCode = require('qrcode');

const app = express();
const port = 3000;

app.get('/qr', async (req, res) => {
  const email = req.query.email || 'test@gmail.com';
  const eventId = req.query.eventId || '123';

  const data = `${email}-${eventId}`;

  try {
    const qr = await QRCode.toDataURL(data);
    res.send(`<img src="${qr}" />`);
  } catch (err) {
    res.status(500).send('Lỗi tạo QR');
  }
});

app.listen(port, () => {
  console.log(`Server chạy tại http://localhost:${port}`);
});