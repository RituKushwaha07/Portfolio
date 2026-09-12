import { Router } from "express";
import Contact from "../models/Contact.js";

const router = Router();

// POST /api/contact - submit the contact form
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are all required." });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }

    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ message: "Message sent successfully.", id: contact._id });
  } catch (err) {
    res.status(500).json({ error: "Failed to send message. Please try again later." });
  }
});

// GET /api/contact - list submitted messages (for your own admin use)
router.get("/", async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export default router;
