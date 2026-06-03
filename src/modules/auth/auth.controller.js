import { Router } from "express";
import { registerService, loginService } from "./auth.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendResponse } from "../../utils/response.js";

const authRouter = Router();

authRouter.post("/register", asyncHandler(async (req, res) => {
    const data = await registerService(req.body);
    sendResponse(res, 201, "Registered successfully", data);
}));

authRouter.post("/login", asyncHandler(async (req, res) => {
    const token = await loginService(req.body);
    res.status(200).json({ message: "Login Success", token });
}));

export default authRouter;