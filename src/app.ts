import express from 'express';
import router from './routes/index.js';

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json());
app.use(router);

app.use((_req, res) => {
  res.status(404).json({ message: 'Recurso solicitado no encontrado' });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
