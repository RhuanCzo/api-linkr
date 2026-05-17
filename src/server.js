import express from "express"
import cors from "cors"
import indexRoutes from "./Routes/indexRoutes.js"

const app = express()

app
.use(express.json())
.use(cors())
.use(indexRoutes)
const port = process.env.Port || 5000

app.listen(port, () => console.log(`Running in ${port}`))
