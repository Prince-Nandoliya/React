import axios from "axios";

const BASE_URL = (import.meta.env.VITE_BASE_URL || "").replace(/\/+$/, "");

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 25000,
});

const getErrorMessage = (error) => {
  if (!BASE_URL) {
    return "API base URL is missing. Please configure VITE_BASE_URL in your environment.";
  }
  return error.response?.data?.message || error.message || "Request failed";
};

export async function getAllTrips() {
  try {
    const res = await api.get("/api/trip/all");
    return res.data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
}

export async function getTripById(id) {
  try {
    const res = await api.get(`/api/trip/getTripsById/${encodeURIComponent(id)}`);
    return res.data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
}

export async function addBooking(bookingData) {
  try {
    const res = await api.post("/api/booking/add", bookingData);
    return res.data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
}

// Get My Bookings
export async function getMyBookings(userId) {
  try {
    const res = await api.get(
      `/api/booking/my-bookings/${encodeURIComponent(userId)}`
    );
    return res.data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
}

export async function cancelBooking(id, userId) {
  try {
    const res = await api.patch(`/api/booking/cancel/${encodeURIComponent(id)}`, {
      userId,
    });
    return res.data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
}
