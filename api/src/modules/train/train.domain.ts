import type { CreateTrainInput } from "./train.validation.ts";
import type { ITrain } from "./train.model.ts";

export function buildTrain(input: CreateTrainInput, createdBy: string): Omit<ITrain, "_id"> {
  const now = new Date();

  return {
    ...input,
    timezone: "Asia/Dhaka",
    createdBy,
    capacity: 100,
    confirmedCount: 0,
    createdAt: now,
    updatedAt: now,
  };
}
