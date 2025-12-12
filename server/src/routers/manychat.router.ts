import { Router } from "express";
import { manychatController } from "../controllers/manychat.controller.js";
import asyncHandler from "../middleware/asyncHandler.js";

const manychatRouter = Router();

manychatRouter.get('/page/get-info', asyncHandler(manychatController.getInfo));
manychatRouter.post('/sending/message', asyncHandler(manychatController.sendMessage));

export default manychatRouter;
