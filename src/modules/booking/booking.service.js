import Booking from "../../database/models/Booking.model.js";
import { BadRequestException, ForbiddenException, NotFoundException } from "../../utils/ApiError.js";

export const createBookingService = async (userId, { title, bookingDate }) => {
    const date = new Date(bookingDate);
    if (date < new Date()) throw new BadRequestException("Booking date cannot be in the past");

    return await Booking.create({ userId, title, bookingDate: date });
};

export const getMyBookingsService = async (userId, { search, sort }) => {
    const filter = { userId };
    if (search) filter.title = { $regex: search, $options: "i" };

    const query = Booking.find(filter);
    if (sort) query.sort({ [sort]: 1 });

    return await query;
};

export const getBookingByIdService = async (userId, bookingId) => {
    const booking = await Booking.findById(bookingId);
    if (!booking) throw new NotFoundException("Booking not found");
    if (booking.userId.toString() !== userId) throw new ForbiddenException();
    return booking;
};

export const updateBookingService = async (userId, bookingId, updates) => {
    const booking = await Booking.findById(bookingId);
    if (!booking) throw new NotFoundException("Booking not found");
    if (booking.userId.toString() !== userId) throw new ForbiddenException();
    if (booking.status === "cancelled") throw new BadRequestException("Cannot update a cancelled booking");

    Object.assign(booking, updates);
    return await booking.save();
};

export const cancelBookingService = async (userId, bookingId) => {
    const booking = await Booking.findById(bookingId);
    if (!booking) throw new NotFoundException("Booking not found");
    if (booking.userId.toString() !== userId) throw new ForbiddenException();

    booking.status = "cancelled";
    return await booking.save();
};