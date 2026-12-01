import 'dotenv/config';
import app from './app';

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API GymFit rodando em http://localhost:${PORT}`);
});
