import { Router } from "express";
import { getContent, publishPost } from "../Controllers/contentController.js";
import { validateSchema } from "../Midlewares/authValidateSchema.js";
import postSchema from "../models/postSchema.js";

const router = Router()

router.get("/timeline/content", getContent)
router.post("/timeline/content", validateSchema(postSchema), publishPost)

export default router