import express from 'express';
import type { ErrorRequestHandler } from 'express';
import router from './routes/index.js';

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json());
app.use(router);

app.use((_req, res) => {
  res.status(404).json({ message: 'Recurso solicitado no encontrado' });
});

const handleServerError: ErrorRequestHandler = (error, _req, res, _next) => {
  void _next;
  console.error(error);
  res.status(500).json({ message: 'Ha ocurrido un error en el servidor' });
};

app.use(handleServerError);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
