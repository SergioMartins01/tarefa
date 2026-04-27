import express from 'express';
import cors from 'cors';
import productRoutes from './routes/product.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// 👇 adiciona prefixo /api (padronização)
app.use('/api', productRoutes);

app.listen(3001, () => console.log("Products service running on 3001"));