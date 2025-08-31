import express from 'express'
import {client} from '@repo/db/client'
const app = express()
const PORT=3002


app.use(express.json())
app.get('/',(req,res)=>{
    res.send("hello world")
})

app.post('/signup',async(req,res)=>{
    const username = req.body.username
    const email= req.body.email
    const password = req.body.password
    const user =await client.user.create({
        data:{
            username:username,
            email:email,
            password:password
        }
    })
    res.json({
        message:"user created successfully",
        id:user.id
    })
})


app.listen(PORT,()=>{
    console.log(`the http server is running on port ${PORT}`)
})