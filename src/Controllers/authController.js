import bcrypt from "bcrypt"
import db from "../Database/db.js"

export default async function signUp(req, res) {
    const { email, password, name, url } = req.body
    console.log(email)

    try {
        const emailExixt = await db.query(`SELECT * FROM users WHERE email = $1;`, [email])
        console.log(emailExixt.rowCount)
        if (emailExixt.rowCount !== 0) {
            return res.status(409).send("O email inserido já está cadastrado")
        }

        const passwordHash = bcrypt.hashSync(password, 10)

        await db.query(`INSERT INTO users (name, email, password) VALUES ($1, $2, $3);`, [name, email, passwordHash])

        return res.sendStatus(200)

    } catch (err) {
        console.log(err)
        return res.status(500).send(err.message)
    }

}