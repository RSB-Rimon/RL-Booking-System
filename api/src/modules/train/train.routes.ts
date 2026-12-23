import { Router } from "express";
import trainControllers from "./train.controllers.ts";

export const trainRouter = Router();

trainRouter.get('/managed', trainControllers.getManagedTrains);
trainRouter.get('/', trainControllers.getAllTrains);
trainRouter.post('/', trainControllers.createTrain);
