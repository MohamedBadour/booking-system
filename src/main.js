import express from "express";
import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./database/connection.js";
import { globalErrorMiddleware } from "./middlewares/error.middleware.js";
import authRouter from "./modules/auth/auth.controller.js";
import bookingRouter from "./modules/booking/booking.controller.js";

const app = express();
app.use(express.json());

connectDB();

app.use("/api/auth", authRouter);
app.use("/api/bookings", bookingRouter);

app.use(globalErrorMiddleware);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});