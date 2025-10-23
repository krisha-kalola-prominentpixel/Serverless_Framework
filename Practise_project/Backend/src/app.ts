import express from 'express';
import userRoutes from './routes/userRoutes';
import cors from 'cors';

const app = express()
app.use(cors());
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Serverless API is running locally!')
})

app.use('/api/users', userRoutes)

export default app;
