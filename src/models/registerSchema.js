import joi from "joi"

const userSchema = joi.object({
    email: joi.string().email().max(50).required(),
    password: joi.string().min(8).required(),
    name: joi.string().min(3).max(30).required(),
    url: joi.string().uri()
})

export default userSchema