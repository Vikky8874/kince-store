import express from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { validate } from "../middleware/errorHandler.js";
import { sendMail } from "../utils/mailer.js";

const router = express.Router();

const supportLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Too many support requests. Please try again later." },
});

const supportSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  subject: z.string().min(3).max(120),
  message: z.string().min(10).max(2000),
  orderId: z.string().optional().default(""),
  website: z.string().optional().default(""), // honeypot
});

router.post("/", supportLimiter, validate(supportSchema), async (req, res) => {
  try {
    const { name, email, subject, message, orderId, website } = req.body;
    if (website) {
      // Honeypot triggered: silently accept to fool bots
      return res.json({ success: true, message: "Message received" });
    }

    const to = process.env.SUPPORT_EMAIL || "vch8874@gmail.com";
    await sendMail({
      to,
      subject: `[Support] ${subject}${orderId ? ` (Order #${orderId})` : ""}`,
      text: `From: ${name} <${email}>\nOrder: ${orderId || "N/A"}\n\n${message}`,
    });

    res.json({ success: true, message: "Your message has been sent. We will reply shortly." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
