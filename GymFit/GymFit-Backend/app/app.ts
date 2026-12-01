import express from 'express';
import { tratarErros } from '../lib/erros';
import cors from 'cors';

import perfil from './routes/perfil';
import historico from './routes/historico';

const app = express();
app.use(cors());
app.use(express.json());
app.use((req, _res, next) => {
  req.body ??= {}; // Express 5: sem corpo, req.body vem undefined
  next();
});

app.get('/', (_req, res) => res.json({ api: 'GymFit', status: 'ok' }));

app.use('/perfil', perfil);
app.use('/historico', historico);

app.use((req, res) => {
  res.status(404).json({ erro: `Rota não encontrada: ${req.method} ${req.originalUrl}` });
});

app.use(tratarErros);

export default app;
