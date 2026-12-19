
import express, { type Express, type Request, type Response } from 'express';

export const availabilityRouter = express.Router();

availabilityRouter.get('/', (req:Request, res:Response) => {
  res.send('server is running and this is the availability route');
});

