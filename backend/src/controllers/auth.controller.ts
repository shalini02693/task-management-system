import { prisma } from "../config/prisma";
import bcrypt from "bcrypt";
import { Request, Response } from "express";
import { generateTokens } from "../utils/token";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env";

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return res.status(400).json({ message: "Email exists" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, password: hashed } });
  const tokens = generateTokens(user.id);

  res.json({ user: { id: user.id, email: user.email }, ...tokens });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ message: "Invalid login" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const tokens = generateTokens(user.id);
  res.json({ user: { id: user.id, email: user.email }, ...tokens });
};

export const refresh = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ message: "No refresh token" });

  try {
    const decoded: any = jwt.verify(refreshToken, ENV.JWT_REFRESH_SECRET);
    const tokens = generateTokens(decoded.userId);
    res.json(tokens);
  } catch {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
};

export const me = async (req: any, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { id: true, email: true }
  });
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ user });
};
