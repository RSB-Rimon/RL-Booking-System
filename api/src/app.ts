import express, { type Express, type Request, type Response } from 'express';
import { toNodeHandler } from "better-auth/node";
import { auth } from "./modules/identity/auth.ts";
import router from './routes/index.ts';


const app: Express = express();

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use('/api/v1', router)


app.get('/', (req: Request, res: Response) => {
  res.send('Hello World! this is the api server');
});

// app.listen(5000);
export default app;
