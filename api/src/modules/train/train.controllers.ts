import type { Request, Response } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../identity/auth.ts";
import trainService from "./train.service.ts";
import { createTrainSchema } from "./train.validation.ts";

const getAllTrains = async (_req: Request, res: Response) => {
  const trains = await trainService.loadTrains();
  res.send({ data: trains });
};

const getManagedTrains = async (_req: Request, res: Response) => {
  const requestId = String(res.locals.requestId ?? "");
  try {
    const session = await auth.api.getSession({ headers: fromNodeHeaders(_req.headers) });
    if (!session) {
      res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Sign in to view managed trains.", requestId } });
      return;
    }

    if (session.user.role !== "OPERATOR" && session.user.role !== "ADMIN") {
      res.status(403).json({ error: { code: "FORBIDDEN", message: "Operator or Admin access is required.", requestId } });
      return;
    }

    const trains = await trainService.loadManagedTrains(session.user.id, session.user.role);
    res.json({ data: trains });
  } catch {
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Trains could not be loaded.", requestId } });
  }
};

const createTrain = async (req: Request, res: Response) => {
  const requestId = String(res.locals.requestId ?? "");
  try {
    const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
    if (!session) {
      res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Sign in to create a train.", requestId } });
      return;
    }

    if (session.user.role !== "OPERATOR" && session.user.role !== "ADMIN") {
      res.status(403).json({ error: { code: "FORBIDDEN", message: "Operator or Admin access is required.", requestId } });
      return;
    }

    if (req.body && typeof req.body === "object" && ("capacity" in req.body || "confirmedCount" in req.body)) {
      res.status(403).json({ error: { code: "CAPACITY_CHANGE_FORBIDDEN", message: "Capacity and confirmed count are set by the server.", requestId } });
      return;
    }

    const parsed = createTrainSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "Train details are invalid.",
          requestId,
          issues: parsed.error.issues.map((issue) => ({ path: issue.path.join("."), code: issue.code, message: issue.message })),
        },
      });
      return;
    }

    const train = await trainService.createTrain(parsed.data, session.user.id);
    res.status(201).json(train);
  } catch {
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "The train could not be saved.", requestId } });
  }
};

export default { getAllTrains, getManagedTrains, createTrain };
