import { Router } from "express"
import { validateSchema } from "../Midlawares/validateSchemas.js";
import signUpSchema from "../models/authSchema.js   "
import signUp from "../controllers/authController.js"

const router = Router()

router.post("/sign-up", signUp)

export default router