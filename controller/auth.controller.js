import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const userRegister = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(400).json({ message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);

        return res.cookie('token', token, {
            httpOnly: true,
        }).status(201).json(newUser);
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server error" });
    }
};

export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        return res.cookie('token', token, {
            httpOnly: true,
        }).status(200).json(user);
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server error" });
    }
};

export const isLoggedin = (req, res) => {
    try {
        return res.status(200).json(req.user);
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

export const userLogout = (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
        }).status(200).json({ message: "Logged out successfully" });
    }
    catch (error) {
        return res.status(500).json({ message: "Internal Server error" });
    }
};