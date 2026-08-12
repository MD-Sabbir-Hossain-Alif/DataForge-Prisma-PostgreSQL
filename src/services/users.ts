import {Router} from "express";

import prisma from "@/lib/prisma";

export const users = Router();

users.post("/", async (req, res) => {
  try {
    const user = await prisma.user.create({
      data: req.body,
    });

    res.json({
      success: true,
      message: "User data inserted successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to insert user",
      error,
    });
  }
});

users.get("/", async (req, res) => {
    try {
    const users = await prisma.user.findMany();

    res.json({
        success: true,
        message: "Users data fetched successfully",
        data: users,
    });
    } catch (error) {
    res.status(500).json({
        success: false,
        message: "Failed to fetch users",
        error,
    });
    }
});