import express from 'express';
import bcrypt from 'bcryptjs'; //password ko safe banane ke liye (hashing)
import jwt from 'jsonwebtoken'; //login ke baad secure session maintain karne ke liye
import User from '../models/User.js';
 
const router = express.Router();

//signup route
router.post("/signup", async (req, res) => {
    try{
        const {name,email,password}=req.body;

        //check if user already exsits
        const existingUser = await User.findOne({ email });
        if (existingUser) {
          return res.status(400).json({message:"user already exists"});
        }
        //hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        //create new user
        const user = new User({name,email,password:hashedPassword});
        await user.save();
        res.status(201).json({message: "User registered successfully"});
    }
    catch (error){
            res.status(500).json({ message: error.message });
    }
});

//login

  router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // generate token
    const token = jwt.sign({ id: user._id ,  email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;