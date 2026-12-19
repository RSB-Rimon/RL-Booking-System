import express, { type Express, type Request, type Response } from 'express';
import router from './routes/index.ts';


const app: Express = express();

app.use('/api/v1', router)


app.get('/', (req: Request, res: Response) => {
  res.send('Hello World! this is the api server');
});

// app.listen(5000);
export default app;