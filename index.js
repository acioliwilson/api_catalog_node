import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.get('/api', (req, res) => {
  return res.json({ msg: 'success' });
});

app.post('/api/post', (req, res) => {
    return res.json({ msg: 'success' });
})

app.listen(process.env.PORT || 3000, () => {
  console.log('Running');
});
