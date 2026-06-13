import bcrypt from "bcrypt"
import db from "../Database/db.js"
import jwt from "jsonwebtoken"

export async function signUp(req, res) {
    const user = req.body

    try {
        const emailExixt = await db.query(`SELECT * FROM users WHERE email = $1;`, [user.email])
        console.log(emailExixt.rowCount)
        if (emailExixt.rowCount !== 0) {
            return res.status(409).send("O email inserido já está cadastrado")
        }

        const passwordHash = bcrypt.hashSync(user.password, 10)

        await db.query(`INSERT INTO users (name, email, password) VALUES ($1, $2, $3);`, [user.name, user.email, passwordHash])

        return res.sendStatus(200)

    } catch (err) {
        console.log(err)
        return res.status(500).send(err.message)
    }

}

export async function signIn(req, res) {
    const { email, password } = req.body

    try {

        const userExist = await db.query(
            `SELECT * FROM users WHERE email = $1;`,
            [email]
        )
        if (userExist.rows.length === 0) {
            return res.status(409).send("user or password not found")
        }
        
        const user = userExist.rows[0]
        const passwordOk = bcrypt.compareSync(password, user.password)

        if (!passwordOk) {
            return res.status(409).send("user or password not found")
        }
        const generateToken = (id) => jwt.sign({ id: id }, process.env.SECRET_JWT, { expiresIn: 86400 })
        const token = generateToken(userExist.rows[0].id)

        return res.status(200).send({ token })
    } catch (err) {
        console.log(err)
        return res.status(500).send(err.message)
    }
}