import db from "../Database/db.js"
import jwt from "jsonwebtoken"


export async function getContent(req, res) {
    const { authorization } = req.headers
    const token = authorization.replace("Bearer ", "")

    try {
        jwt.verify(token, process.env.SECRET_JWT, (error, decoded) => {
            if (error) {
                console.log(error)
                return res.status(401).send({ message: "token invalido" })
            }
            console.log(decoded)
        })

        return res.sendStatus(200)
    } catch (err) {
        console.log(err)
        return res.sendStatus(500)
    }
}

export async function publishPost(req, res) {
    const { authorization } = req.headers
    const token = authorization.replace("Bearer ", "")
    const { url, description } = req.body
    console.log(token)

    try {

        const decoded = jwt.verify(token, process.env.SECRET_JWT)


        const searchUser = await db.query(`SELECT id FROM users WHERE id = $1;`, [decoded.id])

        if (searchUser.rows.length === 0) {
            return res.sendStatus(404).send("Usuario nao encontrado")
        }
        const userId = searchUser.rows[0].id

        const publish = await db.query(`INSERT INTO content (user_id, url_post, description) VALUES ($1, $2, $3);`, [userId, url, description])

        res.sendStatus(200)
    } catch (err) {
        console.log(err)
        res.sendStatus(500)
    }
}