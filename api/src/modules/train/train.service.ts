import type { Request, Response } from "express";
import { trainCollection, type ITrain } from "./train.model.ts";


const loadTrains = async(): Promise<ITrain[]> => {
  const cursor = await trainCollection.find();

  
    return cursor.toArray();
}

export default{
    loadTrains  
}; 




