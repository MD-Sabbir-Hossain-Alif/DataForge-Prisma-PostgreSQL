import { Router } from "express";

// Import services
import {users} from "@/services/users";
import {posts} from "@/services/posts";

// Initialize the main API router
const router = Router();

router.use("/users", users);
router.use("/posts", posts);

// Export router to be used in main application
export default router;

