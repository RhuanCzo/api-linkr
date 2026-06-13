import joi from "joi"

const loginSchema = joi.object({
    email: joi.string().max(50).required(),
    password: joi.string().min(8).required()
})

export default loginSchema