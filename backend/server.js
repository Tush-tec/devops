const express = require("express")
const mongoose = require ("mongoose")
const dotenv = require('dotenv')
const User = require('./models/user.model')
const app =  express()

app.use(express.urlencoded({extended: true}))
app.use(express.static("public"))

dotenv.config()



const mongooseConnection = async () => {
    try {
       const connectDB = await  mongoose.connect(`${process.env.CONNECTION_INSTANCE}`)

       console.log("db is connection successful",);
       
    } catch (error) {
        console.log(error || error.message);
        
        process.exit(1)
    }
}

const server = async () => {
    
    try {
        await mongooseConnection()
        app.listen(process.env.PORT, () => {
            console.log(`your server is started on the port ${process.env.PORT}`);
            
        })
    } catch (error) {
        console.log(error || error.message);

        process.exist(1)
    }
}

server()


app.post('/adduser', async(req,res) => {

    const {name, email, password} = req.body

    const user = await User.create(
        {
            name: name,
            email: email,
            password: password

        }
    )
    
   return res.send(user)

})

app.get('/get-user', async (req,res) => {

    const user = await User.find()

    return res.send(user)
})