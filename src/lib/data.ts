import { PlaceHolderImages } from './placeholder-images';

export type Movie = {
  id: string;
  title: string;
  description: string;
  genre: string[];
  duration: number;
  rating: number;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  status: 'now-playing' | 'coming-soon';
  ageRating: string;
};

export type Cinema = {
  id: string;
  name: string;
  city: string;
};

export type Showtime = {
  id: string;
  movieId: string;
  cinemaId: string;
  time: string; // e.g., "14:30"
  dayOffset?: number;
};

export type Combo = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
};

export type Booking = {
  id: string;
  movieId: string;
  cinemaId: string;
  showtime: Showtime;
  date: Date;
  seats: string[];
  combos: { comboId: string; quantity: number }[];
  totalPrice: number;
  userEmail: string;
  userName: string;
};

export const GENRES: string[] = [];

export const MOVIES: Movie[] = [];

export const cities: string[] = [];

export const cinemas: Cinema[] = [];

export const showtimes: Showtime[] = [];

export const combos: Combo[] = [];

export let bookings: Booking[] = [];


export const getMovieById = (id: string) => MOVIES.find(movie => movie.id === id);
export const getCinemaById = (id: string) => cinemas.find(cinema => cinema.id === id);
export const getShowtimeById = (id: string) => showtimes.find(st => st.id === id);
export const getBookingById = (id: string) => bookings.find(booking => booking.id === id);
