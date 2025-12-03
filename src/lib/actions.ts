'use server';

import { redirect } from 'next/navigation';
import { bookings, getBookingById, movies, cinemas, showtimes, combos as allCombos, Showtime } from './data';

export async function lookupBooking(formData: FormData) {
  const bookingId = formData.get('bookingId') as string;
  if (getBookingById(bookingId)) {
    return { booking: getBookingById(bookingId) };
  }
  return { error: 'Booking not found.' };
}

interface BookingDetails {
    movieId: string;
    cinemaId: string;
    showtimeId: string;
    date: string;
    seats: string[];
    combos: { comboId: string; quantity: number }[];
    totalPrice: number;
    userName: string;
    userEmail: string;
}

export async function createBooking(details: BookingDetails) {
  try {
    const newBookingId = `MV${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

    const selectedShowtime = showtimes.find(st => st.id === details.showtimeId);
    if (!selectedShowtime) {
        throw new Error("Invalid showtime");
    }

    const newBooking = {
        id: newBookingId,
        movieId: details.movieId,
        cinemaId: details.cinemaId,
        date: new Date(details.date),
        showtime: selectedShowtime,
        seats: details.seats,
        combos: details.combos,
        totalPrice: details.totalPrice,
        userName: details.userName,
        userEmail: details.userEmail,
    };

    bookings.push(newBooking);

    return { bookingId: newBookingId };

  } catch (error) {
    console.error(error);
    return { error: 'Failed to create booking.' };
  }
}
