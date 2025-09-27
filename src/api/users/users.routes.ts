import express from "express";
import { userController } from "./users.controller";
import { authMiddleware } from "../middlewares/auth";
import { ERole } from "../../app/users/types";

export const usersRouter = express.Router();

usersRouter.get(
  "/users",
  authMiddleware([ERole.MANAGER, ERole.ADMIN]),
  async (req, res, next) => {
    await userController.getUsers(req, res).catch(next);
  },
);

usersRouter.get(
  "/users/:id",
  authMiddleware([ERole.MANAGER, ERole.ADMIN]),
  async (req, res, next) => {
    await userController.getUser(req, res).catch(next);
  },
);

usersRouter.delete(
  "/users/:id",
  authMiddleware([ERole.ADMIN]),
  async (req, res, next) => {
    await userController.deleteUser(req, res).catch(next);
  },
);

usersRouter.post(
  "/users",
  authMiddleware([ERole.MANAGER, ERole.ADMIN]),
  async (req, res, next) => {
    await userController.createUser(req, res).catch(next);
  },
);

usersRouter.put(
  "/users/:id",
  authMiddleware([ERole.ADMIN, ERole.MANAGER]),
  async (req, res, next) => {
    await userController.updateUser(req, res).catch(next);
  },
);

usersRouter.post("/auth/login", async (req, res, next) => {
  await userController.loginUser(req, res).catch(next);
});

usersRouter.post("/auth/register", async (req, res, next) => {
  await userController.registerUser(req, res).catch(next);
});
