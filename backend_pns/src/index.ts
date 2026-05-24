import * as dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import adminRoutes from './routes/admins';
import substanceRoutes from './routes/substances';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rotas da aplicação
app.use(authRoutes);
app.use(adminRoutes);
app.use(substanceRoutes);

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});