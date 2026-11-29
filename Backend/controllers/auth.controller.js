import { app } from "../config/firebase.js";
import { getAuth } from "firebase-admin/auth";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const login = async (req, res) => {
 try {
    const {firebaseToken} = req.body;
    if (!firebaseToken) {
        return res.status(400).json({ message: "Token is required" });
    }
    
    const decoded = await getAuth(app).verifyIdToken(firebaseToken)

    const user =await User.findOneAndUpdate(
        {firebaseUid:decoded.uid},
        {
            $set:{
                name:decoded.name,
                email:decoded.email,
                profilePicture:decoded.picture,
                lastLogin: new Date()
            },
            $setOnInsert:{
                firebaseUid:decoded.uid
            }
        },
        {upsert: true,
            returnDocument: "after"
        }
    )

    const token = jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})
    res.cookie("token",token,{
        httpOnly: true,
        secure: false, // Set to true in production
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })

    return res.status(200).json({message:"Login successful",user})

 } catch (error) {
    return res.status(500).json({message:"login error",error:error.message})

    }
}

export const logout = (req, res) => {
    try {
        res.clearCookie("token",{
            httpOnly: true,
            secure: false, // Set to true in production
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.status(200).json({message:"Logout successful"})
    } catch (error) {
        return res.status(500).json({message:"Logout error",error:error.message})
    }
}

export const me= async (req,res)=>{
    try {
        const user = req.user;
        return res.status(200).json({user})
    } catch (error) {
        return res.status(500).json({message:"Error fetching user",error:error.message})
    }
}