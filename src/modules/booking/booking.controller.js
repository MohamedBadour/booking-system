import { Router } from "express";
import { protect } from "../../middlewares/auth.middleware.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendResponse } from "../../utils/response.js";
import {
    createBookingService,
    getMyBookingsService,
    getBookingByIdService,
    updateBookingService,
    cancelBookingService,
} from "./booking.service.js";

const bookingRouter = Router();

bookingRouter.use(protect);

bookingRouter.post("/", asyncHandler(async (req, res) => {
    const booking = await createBookingService(req.user.id, req.body);
    sendResponse(res, 201, "Booking created", booking);
}));

bookingRouter.get("/", asyncHandler(async (req, res) => {
    const bookings = await getMyBookingsService(req.user.id, req.query);
    sendResponse(res, 200, "Bookings fetched", bookings);
}));

bookingRouter.get("/:id", asyncHandler(async (req, res) => {
    const booking = await getBookingByIdService(req.user.id, req.params.id);
    sendResponse(res, 200, "Booking fetched", booking);
}));

bookingRouter.put("/:id", asyncHandler(async (req, res) => {
    const booking = await updateBookingService(req.user.id, req.params.id, req.body);
    sendResponse(res, 200, "Booking updated", booking);
}));

bookingRouter.delete("/:id", asyncHandler(async (req, res) => {
    const booking = await cancelBookingService(req.user.id, req.params.id);
    sendResponse(res, 200, "Booking cancelled", booking);
}));

export default bookingRouter;