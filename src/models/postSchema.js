import joi from "joi"

const postSchema = joi.object({
    url: joi.string().required(),
    description: joi.string().min(8)
})

export default postSchema