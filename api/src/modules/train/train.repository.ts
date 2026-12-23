import { trainCollection, type ITrain } from "./train.model.ts";

export async function insertTrain(train: Omit<ITrain, "_id">): Promise<ITrain> {
  const result = await trainCollection.insertOne(train);
  return { ...train, _id: result.insertedId };
}

export async function findAllTrains(): Promise<ITrain[]> {
  return trainCollection.find().toArray();
}

export async function findManagedTrains(createdBy?: string): Promise<ITrain[]> {
  return trainCollection.find(createdBy ? { createdBy } : {}).toArray();
}
