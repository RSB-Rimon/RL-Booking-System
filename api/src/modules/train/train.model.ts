import { ObjectId } from "mongodb";

export interface ITrain {   
  _id?: string | ObjectId;

  name: string;
  number: string;

  origin: string;
  destination: string;

  departureTime: string;
  arrivalTime: string;
  timezone: "Asia/Dhaka";

  fare: {
    amountMinor: number;
    currency: "BDT";
  };

  capacity: 100;
  confirmedCount: number;

  createdAt: string | Date;
  updatedAt: string | Date;
}