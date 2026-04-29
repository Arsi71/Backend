import 'dotenv/config'
import express from'express'
import{dbconnect}from'./Src/Config/db.js'
import productRoutes from './Src/Routes/routes.js'
const app=express()
const PORT=process.env.PORT||3000

app.use(express.json())
dbconnect()


app.use('/api/products',productRoutes)















app.listen(PORT,()=>console.log(`server is running on ${PORT}`))
