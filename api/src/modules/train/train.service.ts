import type { Request, Response } from "express";
import type { ITrain } from "./train.model.ts";


const loadTrains = async(): Promise<ITrain[]> => {
    return fakeTrains;
}

export default{
    loadTrains
}


const fakeTrains : ITrain[] = [
 
  {
    "_id": "691f1c2a4f8e5b0012345678",
    "name": "Dhaka Express",
    "number": "EX-101",
    "origin": "Dhaka",
    "destination": "Chattogram",
    "departureTime": "08:30",
    "arrivalTime": "17:45",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 85000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 37,
    "createdAt": "2026-12-18T09:00:00.000Z",
    "updatedAt": "2026-12-18T09:00:00.000Z"
  },
  {
    "_id": "691f1c2a4f8e5b0012345679",
    "name": "Subarna Express",
    "number": "EX-702",
    "origin": "Dhaka",
    "destination": "Chattogram",
    "departureTime": "15:00",
    "arrivalTime": "21:30",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 95000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 65,
    "createdAt": "2026-12-18T10:00:00.000Z",
    "updatedAt": "2026-12-18T10:00:00.000Z"
  },
  {
    "_id": "691f1c2a4f8e5b0012345680",
    "name": "Paharika Express",
    "number": "EX-719",
    "origin": "Chattogram",
    "destination": "Sylhet",
    "departureTime": "09:00",
    "arrivalTime": "18:30",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 75000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 42,
    "createdAt": "2026-12-18T11:00:00.000Z",
    "updatedAt": "2026-12-18T11:00:00.000Z"
  }
]
