const express =require('express')
const router = express.Router()
//Creating a mongoose model which is also a class and it is used to create objects.
const User = require('../model/userModel') 

//Getting all
router.get('/', async (req,res)=>{
    try {
        const users = await User.find()
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json(error.message) //500-Internal server error
    }
})

//Get one
router.get('/:id', getUser, async (req,res) =>{
    res.status(200).send(res.user)
})

//Creating one
router.post('/', async (req,res) =>{
    //Created an object/instance from the mongoose model 'User'
    const user = new User({
        name : req.body.name ,
        age : req.body.age,
        gender : req.body.gender
    })
    try {
        await user.save()
        res.status(201).json(user) //new resource was created.  
    } catch (error) {
        res.status(400).send(error.message) //400-Request fails when the user's body has an error
    }
})

//Updating one
router.patch('/:id', getUser, async (req,res)=>{
    if(req.params.name != null){
        res.user.name = req.body.name
    }
    if(req.params.age != null){
        res.user.age = req.body.age
    }
    if(req.params.gender != null){
        res.user.gender = req.body.gender
    } try {
        const updatedUser = await res.user.save()
        res.status(200).json(updatedUser)
        console.log(updatedUser)
    } catch (error) {
        res.status(400).json({ message : error.message})
    }
})

//Deleting one
router.delete('/:id', getUser , async(req,res)=>{
    try{
        await res.user.deleteOne()
        res.status(200).json({ message: 'Deleted the user.'})
    }catch(error){
        res.status(400).json({ message : error.message})
    }
})

//Middleware to get the user from the request made by the client.
async function getUser(req, res, next){
    let user;
    try {
        user = await User.findById(req.params.id)
        if(user == null){
            return res.status(404).json({ message: 'Cannot find the user.'})
    }
    } catch (error) {
        return res.status(500).json({ error: error.message})
    }
    //Middlewares cannot return any data so it mounts the data to the global/shared objects like 'req' and 'res'
    res.user = user
    next()
}

module.exports = router