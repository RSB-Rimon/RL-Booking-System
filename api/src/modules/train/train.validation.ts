import { z } from "zod";

const localDateSchema = z.string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format")
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }, "Enter a valid calendar date");

const localTimeSchema = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Use 24-hour HH:MM format");

export const createTrainSchema = z.object({
  name: z.string().trim().min(1),
  number: z.string().trim().min(1),
  origin: z.string().trim().min(1),
  destination: z.string().trim().min(1),
  departureDate: localDateSchema,
  arrivalDate: localDateSchema,
  departureTime: localTimeSchema,
  arrivalTime: localTimeSchema,
  fare: z.object({
    amountMinor: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    currency: z.literal("BDT"),
  }).strict(),
}).strict();

export type CreateTrainInput = z.infer<typeof createTrainSchema>;
