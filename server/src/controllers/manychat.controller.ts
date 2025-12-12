import type { Request, Response } from "express";
import dotenv from "dotenv";
import { manychatService } from "../services/manychat.service.js";
dotenv.config();

class ManychatController {
  async getInfo(req: Request, res: Response) {
    const data = await manychatService.getPageInfo();
    res.status(200).json({ success: true, data });
  }

  async sendMessage(req: Request, res: Response) {
    const { subscriber_id, message_text } = req.body;

    if (!subscriber_id || !message_text) {
      const err = new Error("Subscriber ID and message text are required.");
      (err as any).statusCode = 400;
      throw err;
    }

    const result = await manychatService.sendContent(subscriber_id, message_text);
    res.status(200).json({ success: true, data: result });
  }
}

export const manychatController = new ManychatController();
