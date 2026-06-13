import { Router } from "express";
import { getContent } from "../Controllers/contentController";

const router = Router()

router.get("/timeline/content", getContent)

export default router