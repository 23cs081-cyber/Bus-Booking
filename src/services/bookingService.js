import api from "./api";

const BOOKINGS_URL = "/bookings";

export const getBookings = async () => {
  try {
    const response = await api.get(BOOKINGS_URL);
    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const addBooking = async (booking) => {
  try {
    // Ensure proper payload
    if (!booking || !booking.busId || !booking.name || !booking.email || !booking.seats || booking.seats.length === 0 || !booking.date) {
      throw new Error("Invalid booking data");
    }

    const response = await api.post(BOOKINGS_URL, booking);
    return response.data;
  } catch (error) {
    console.error("Error adding booking:", error.response || error.message);
  }
};

export const updateBooking = async (id, booking) => {
  try {
    const response = await api.put(`${BOOKINGS_URL}/${id}`, booking);
    return response.data;
  } catch (error) {
    console.error("Error updating booking:", error.response || error.message);
  }
};

export const deleteBooking = async (id) => {
  try {
    await api.delete(`${BOOKINGS_URL}/${id}`);
  } catch (error) {
    console.error("Error deleting booking:", error.response || error.message);
  }
};
