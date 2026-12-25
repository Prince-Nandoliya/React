import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function getAllTrips() {
  try {
    const res = await axios.get(`${BASE_URL}/api/trip/all`);
    return res.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}

export async function getTripById(id) {
  try {
    const res = await axios.get(`${BASE_URL}/api/trip/getTripsById/${id}`);
    return res.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}

export async function addBooking(bookingData) {
  try {
    const res = await axios.post(`${BASE_URL}/api/booking/add`, bookingData);
    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}

// Get My Bookings
export async function getMyBookings(userId) {
  try {
    const res = await axios.get(
      `${BASE_URL}/api/booking/my-bookings/${userId}`,
    );

    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}

export async function cancelBooking(id, userId) {
  try {
    const res = await axios.patch(`${BASE_URL}/api/booking/cancel/${id}`, {
      userId,
    });

    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
}
