const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/blacklist.model')

/**
 * @name  registerUserController
 * @description Register a new user, expects username, email and password in the request body
 * @access Public
 */

async function registerUserController(req,res) {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({
            message: 'please provide username, email and password'
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{username},{email}]
    })

    if(isUserAlreadyExists) {
        return res.status(400).json({
            message: 'user already exists'
        })
    }

    const hash = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        {id:user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn:'1d'}
    )

        res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
    })

    res.status(201).json({
        message:'user registered succesfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

/**
 * @name loginUserController
 * @description login a user, expects email and password in the req body
 * @access Public
 */

async function loginUserController(req,res){
    const {email,password} = req.body

    const user = await userModel.findOne({email})


    if(!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    
    if(!isPasswordValid) {
        return res.status(400).json({
            message:'Invalid email or password'
        })
    }

       const token = jwt.sign(
        {id:user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn:'1d'}
    )

        res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000
    })


    res.status(200).json({
        message: 'User loggedIn successfully',
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })


}

/**
 * @name logoutUserController
 * @description logout a user, clear the token from cookie and add the token in blacklist
 * @access Public
 */ 

async function logoutUserController(req,res){
    const token = req.cookies.token

    if(token){
        await tokenBlacklistModel.create({token})
    }

    res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax"
})

    res.status(200).json({
        message: 'user logged out successfully'
    })


}

/**
 * @name getMeController
 * @description Get the details of the currently logged-in user
 * @access Private 
 */
async function getMeController(req,res){
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: 'user details fetched successfully',
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}
