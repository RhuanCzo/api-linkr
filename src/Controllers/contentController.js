import db from "../Database/db.js"
import jwt from "jsonwebtoken"
import urlMetadata from 'url-metadata'


export async function getContent(req, res) {
    const { authorization } = req.headers
    const token = authorization.replace("Bearer ", "")

    try {
        const decoded = jwt.verify(token, process.env.SECRET_JWT)
        const userImage = await db.query(`SELECT users.image FROM users WHERE users.id = $1;`, [decoded.id])
        const posts = await db.query(`SELECT users.name, users.image, url, description FROM posts JOIN users ON user_id = users.id ORDER BY posts.id DESC LIMIT 20;`)
        const mapSnippet = await Promise.all(
            posts.rows.map(async (p) => {
                try {
                    const snippet = await urlMetadata(p.url)
                    return {
                        title: snippet.title,
                        image: snippet.image,
                        description: snippet.description
                    }

                } catch (err) {
                    console.log(err)
                }
            }))

        const content = { userImage: userImage.rows[0].image, posts: posts.rows, snippets: mapSnippet }
        console.log(content)
        return res.send(content)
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
            return res.sendStatus(404)
        }
        const userId = searchUser.rows[0].id

        const publish = await db.query(`INSERT INTO posts (user_id, url, description) VALUES ($1, $2, $3);`, [userId, url, description])
        res.sendStatus(200)
    } catch (err) {
        console.log(err)
        return res.sendStatus(500)

    }
}

export async function openSnippet(req, res) {
    const { id } = req.params
    
    try {             
        const searchUrl = await db.query(`SELECT * FROM posts WHERE posts.id = $1;`, [id])
        
        if (searchUrl.rows.length === 0) {
            return res.sendStatus(404)
        }

        const link = searchUrl.rows[0].url

        return res.redirect(link)
    } catch (err) {
        console.log(err)
        return res.sendStatus(500)
    }
}