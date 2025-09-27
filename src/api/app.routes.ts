import express from "express";
import { usersRouter } from "./users/users.routes";

export const router = express.Router();

router.use("/api", usersRouter);
