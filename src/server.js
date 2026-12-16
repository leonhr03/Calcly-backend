import express from 'express';
import { loadExams } from './features/pdf.js';

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());

app.get('/api/ping', (req, res) => {
  res.status(200)
  res.json({ message: 'server is avaible' });
});

app.get('/api/exams', loadExams);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
