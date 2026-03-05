import jwt from "jsonwebtoken";
import { ENV } from "./env.js";

export const generateAuthToken = (userId) => {
  const token = jwt.sign({ userId: userId }, ENV.JWT_SECRET, {
    expiresIn: ENV.JWT_EXPIRES_IN,
  });

  return token;
};
