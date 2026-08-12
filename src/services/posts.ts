import {Router} from "express";

import prisma from "@/lib/prisma";

export const posts = Router();

posts.post("/", async (req, res) => {
    // Get all users from the database
    const usersData = req.body;
    const users = await prisma.user.create(usersData);

    res.json({
    success: true,
    message: "Users Data inserted successfully",
    data: users,
    });
});