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

export const GENRES: string[] = ["Hành động", "Hài", "Kinh dị", "Tình cảm", "Khoa học viễn tưởng", "Hoạt hình"];

export const MOVIES: Movie[] = [
  {
    id: 'movie-1',
    title: 'Biệt Đội Báo Thù: Hồi Kết',
    description: 'Sau các sự kiện tàn khốc của Avengers: Infinity War (2018), vũ trụ chìm trong đống tro tàn. Với sự giúp đỡ của các đồng minh còn lại, Biệt đội Avengers tập hợp một lần nữa để đảo ngược hành động của Thanos và khôi phục lại sự cân bằng cho vũ trụ.',
    genre: ["Hành động", "Khoa học viễn tưởng"],
    duration: 181,
    rating: 8.4,
    posterUrl: PlaceHolderImages.find(p => p.id === 'avengers')?.imageUrl || '',
    backdropUrl: PlaceHolderImages.find(p => p.id === 'avengers-backdrop')?.imageUrl || '',
    trailerUrl: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
    status: 'now-playing',
    ageRating: 'T13',
  },
];

export const cities: string[] = ["Hồ Chí Minh", "Hà Nội", "Đà Nẵng"];

export const cinemas: Cinema[] = [
    { id: 'cinema-1', name: 'CGV Landmark 81', city: 'Hồ Chí Minh' },
    { id: 'cinema-2', name: 'Lotte Cinema Gò Vấp', city: 'Hồ Chí Minh' },
    { id: 'cinema-3', name: 'BHD Star Bitexco', city: 'Hồ Chí Minh' },
    { id: 'cinema-4', name: 'CGV Aeon Long Biên', city: 'Hà Nội' },
    { id: 'cinema-5', name: 'Lotte Cinema Thăng Long', city: 'Hà Nội' },
    { id: 'cinema-6', name: 'CGV Vincom Đà Nẵng', city: 'Đà Nẵng' },
];

export const showtimes: Showtime[] = [
    { id: 'st-1', movieId: 'movie-1', cinemaId: 'cinema-1', time: '18:00' },
    { id: 'st-2', movieId: 'movie-1', cinemaId: 'cinema-1', time: '20:45' },
    { id: 'st-3', movieId: 'movie-1', cinemaId: 'cinema-1', time: '22:00', dayOffset: 1 },
    { id: 'st-4', movieId: 'movie-1', cinemaId: 'cinema-4', time: '19:30' },
    { id: 'st-5', movieId: 'movie-1', cinemaId: 'cinema-4', time: '21:00' },
];

export const combos: Combo[] = [
    {
        id: 'combo-1',
        name: 'Bắp + Nước',
        description: '1 Bắp rang bơ lớn và 1 nước ngọt tự chọn.',
        price: 89000,
        imageUrl: PlaceHolderImages.find(p => p.id === 'combo-popcorn')?.imageUrl || ''
    },
    {
        id: 'combo-2',
        name: 'Nachos + Nước',
        description: '1 phần Nachos phô mai và 1 nước ngọt tự chọn.',
        price: 99000,
        imageUrl: PlaceHolderImages.find(p => p.id === 'combo-nachos')?.imageUrl || ''
    },
     {
        id: 'combo-3',
        name: 'Bắp rang solo',
        description: '1 Bắp rang bơ lớn cho tín đồ của bắp.',
        price: 60000,
        imageUrl: PlaceHolderImages.find(p => p.id === 'combo-popcorn-solo')?.imageUrl || ''
    }
];

export let bookings: Booking[] = [];


export const getMovieById = (id: string) => MOVIES.find(movie => movie.id === id);
export const getCinemaById = (id: string) => cinemas.find(cinema => cinema.id === id);
export const getShowtimeById = (id: string) => showtimes.find(st => st.id === id);
export const getBookingById = (id: string) => bookings.find(booking => booking.id === id);
