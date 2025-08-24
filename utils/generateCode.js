import crypto from "crypto";

export const generateCode = (length = 12) => {
  return crypto.randomBytes(length).toString("hex");
};