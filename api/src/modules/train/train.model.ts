import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export interface ITrain {   
  _id?: string | ObjectId;

  name: string;
  number: string;

  origin: string;
  destination: string;

  departureDate: string;
  arrivalDate: string;
  departureTime: string;
  arrivalTime: string;
  timezone: "Asia/Dhaka";

  createdBy: string;

  fare: {
    amountMinor: number;
    currency: "BDT";
  };

  capacity: 100;
  confirmedCount: number;

  createdAt: string | Date;
  updatedAt: string | Date;
};

export const trainCollection = db.collection<ITrain>("trains");
  
