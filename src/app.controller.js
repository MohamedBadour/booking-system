import express from "express";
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

export default app;