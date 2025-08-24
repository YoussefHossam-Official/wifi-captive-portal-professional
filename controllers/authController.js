import Card from "../models/Card.js";
import { generateCode } from "../utils/generateCode.js";

export const login = async (req, res) => {
  const { code, deviceId, dataUsed } = req.body;
  const card = await Card.findOne({ code });
  if (!card) return res.status(404).json({ message: "Invalid code" });

  const now = new Date();
  if (card.validUntil < now) return res.status(403).json({ message: "Code expired" });
  if (card.deviceId && card.deviceId !== deviceId)
    return res.status(403).json({ message: "Code already used on another device" });

  if (!card.deviceId) card.deviceId = deviceId;
  card.dataUsed += dataUsed;
  if (card.dataUsed > card.dataLimit)
    return res.status(403).json({ message: "Data limit reached" });

  card.used = true;
  await card.save();
  res.json({ message: "Access granted", remainingData: card.dataLimit - card.dataUsed });
};

export const generateCard = async (req, res) => {
  const code = generateCode(6);
  const validUntil = new Date(Date.now() + 2 * 60 * 60 * 1000);

  const newCard = new Card({ code, validUntil, dataLimit: 1024 });
  await newCard.save();
  res.json({ message: "Card created", card: newCard });
};