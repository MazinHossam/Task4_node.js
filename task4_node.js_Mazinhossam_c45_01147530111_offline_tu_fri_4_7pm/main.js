const express = require('express')
const fs = require('node:fs')
const { Server } = require('http')
const app = express()
const port = 3000

app.use(express.json())


const users = JSON.parse(fs.readFileSync('./data.json', 'utf-8'))
console.log(users)

app.get("/allusers", (req, res) => {
    res.json(users)
})
app.get('/userfindbyage', (req, res) => {
    let { minage } = req.query
    const userData = users.filter(users => users.age == minage)
    if (userData >= minage) {
        res.json(userData)
    } else {
        res.json(`user is not found`)
    }
})
app.get('/getUserByName', (req, res) => {
    let { name } = req.query
    const userData = users.find(users => users.name == name)
    if (userData) {
        res.json(userData)
    } else {
        res.json(`user is not found`)
    }
})

app.get('/getUserById/:id', (req, res) => {
    let { id } = req.params
    const userData = users.find(users => users.id == id)
    if (userData) {
        res.json(userData)
    } else {
        res.json(`user is not found`)
    }
})

app.post('/addUser', (req, res) => {
    let { name, email } = req.body
    let id = users.length + 1
    const userData = users.find(users => users.email == email)
    if (!userData) {
        users.push({ id, name, email })
        fs.writeFileSync('./data.json', JSON.stringify(users))
        res.json({ massage: "user added successfuly", users })
    } else {
        res.json({ massage: "user already exists." })
    }

})

app.patch("/updateUser/:id", (req, res) => {
    let { id } = req.params
    let userData = users.findIndex(users => users.id == id)
    if (userData == -1) {
        res.json("User is not found")
    } else {
        let { name, email } = req.body || {}
        name ? users[userData].name = name : null
        email ? users[userData].email = email : null

        fs.writeFileSync('./data.json', JSON.stringify(users));
        res.json({ message: "user upadted", users })
    }
})

app.delete('/deleteuserbyid/:id', (req, res) => {
    let { id } = req.params
    const userData = users.findIndex(users => users.id == id)
    if (userData !== -1) {
        users.splice(userData, 1)
        fs.writeFileSync('./data.json', JSON.stringify(users))
        res.json({ massage: "user deleted successfully", users })
    } else {
        res.json("user is not found")
    }
})







app.listen(port, () => {
    console.log("server is running")
})

