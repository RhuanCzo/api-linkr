import { Router } from "express";
import authRouter from "./authRouter.js"
import contentRouter from "./contentRouter.js"

const router = Router()

router.use(authRouter, contentRouter)

export default router