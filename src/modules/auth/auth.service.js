import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../../database/models/User.model.js";
import { BadRequestException, UnauthorizedException } from "../../utils/ApiError.js";

export const registerService = async ({ fullName, email, password }) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new BadRequestException("Email already exists");

    if (password.length < 8) throw new BadRequestException("Password must be at least 8 characters");

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ fullName, email, password: hashedPassword });

    return { fullName: user.fullName, email: user.email };
};

export const loginService = async ({ email, password }) => {
    const user = await User.findOne({ email });
    if (!user) throw new UnauthorizedException("Invalid email or password");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException("Invalid email or password");

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });

    return token;
};