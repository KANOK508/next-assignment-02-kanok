import type { Request } from "express";
import type { AuthUser } from "../types/index.js";
import { AppError } from "./AppError.js";

export const getUser = (req: Request): AuthUser => {
  if (!req.user) {
    throw new AppError(401, "Unauthorized: authentication required");
  }
  return req.user;
};
