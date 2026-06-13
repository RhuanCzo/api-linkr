import { Router } from "express"
import { signIn, signUp } from "../controllers/authController.js"
import { validateSchema } from "../Midlewares/authValidateSchema.js";
import userSchema from "../models/registerSchema.js";
import loginSchema from "../models/loginSchema.js";

const router = Router()

router.post("/sign-up", validateSchema(userSchema), signUp)
router.post("/sign-in", validateSchema(loginSchema), signIn)

export default router