import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Chat from "../models/Chat.js";

const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '7d'});
}

// api for register

export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.json({ success: false, message: "User already exists" });
        }

        const user = new User({ name, email, password });
        await user.save();

        const token = generateToken(user._id); // ✅ Generate token


        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token
        });

    } catch (error) {
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};





export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    // use matchPassword method from userModel.js
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    // generate token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

    // api to get user profile
export const getUser = async (req, res) => {
  try {
    // req.user should already be set by protect middleware
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Get user error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
// api to 


export const getPublishedImages = async (req, res) => {
    try {
       const publishedImageMessages = await Chat.aggregate([
        { $unwind: "$messages" },
        { $match: { "messages.isPublished": true,
           "messages.isImage": true } },
           {
            $project: {
              _id: 0,
              imageUrl: "$messages.content",
              username: "$username",
           }
          }
       ])
res.status(200).json({success: true, images: publishedImageMessages.reverse()});
    } catch (error) {
        console.error("Get published images error:", error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
  }