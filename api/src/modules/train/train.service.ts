import { buildTrain } from "./train.domain.ts";
import { findAllTrains, findManagedTrains, insertTrain } from "./train.repository.ts";
import type { CreateTrainInput } from "./train.validation.ts";

async function loadTrains() {
  const trains = await findAllTrains();
  return trains.map(toPublicTrain);
}

async function loadManagedTrains(userId: string, role: "OPERATOR" | "ADMIN") {
  const trains = await findManagedTrains(role === "OPERATOR" ? userId : undefined);
  return trains.map(toPublicTrain);
}

async function createTrain(input: CreateTrainInput, createdBy: string) {
  const train = await insertTrain(buildTrain(input, createdBy));
  return toPublicTrain(train);
}

function toPublicTrain(train: Awaited<ReturnType<typeof insertTrain>>) {
  return {
    id: String(train._id),
    name: train.name,
    number: train.number,
    origin: train.origin,
    destination: train.destination,
    departureDate: train.departureDate,
    arrivalDate: train.arrivalDate,
    departureTime: train.departureTime,
    arrivalTime: train.arrivalTime,
    fare: train.fare,
    capacity: train.capacity,
    remainingSeats: train.capacity - train.confirmedCount,
    advisory: true as const,
    createdAt: train.createdAt,
    updatedAt: train.updatedAt,
  };
}

export default { loadTrains, loadManagedTrains, createTrain };
