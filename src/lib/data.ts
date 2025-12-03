import { PlaceHolderImages } from './placeholder-images';

export type Movie = {
  id: string;
  title: string;
  description: string;
  genre: string[];
  duration: number; // in minutes
  rating: number; // out of 10
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  status: 'now-playing' | 'coming-soon';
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

const getImageUrl = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Galaxy Runners',
    description: 'In a galaxy torn by war, a group of rogue pilots band together to deliver a package that could end the conflict. But the empire will stop at nothing to get it first.',
    genre: ['Sci-Fi', 'Action'],
    duration: 148,
    rating: 8.5,
    posterUrl: getImageUrl('movie-poster-2'),
    backdropUrl: getImageUrl('movie-backdrop-2'),
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    status: 'now-playing',
  },
  {
    id: '2',
    title: 'The Last Stand-Up',
    description: 'A down-on-his-luck comedian discovers his jokes can alter reality. He must decide between fame and fixing the world, one punchline at a time.',
    genre: ['Comedy', 'Fantasy'],
    duration: 110,
    rating: 7.9,
    posterUrl: getImageUrl('movie-poster-3'),
    backdropUrl: getImageUrl('movie-backdrop-3'),
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    status: 'now-playing',
  },
  {
    id: '3',
    title: 'Echoes of the Past',
    description: 'A historian uncovers a conspiracy that spans centuries, finding herself in a race against time to prevent a catastrophic event from repeating.',
    genre: ['Drama', 'Thriller'],
    duration: 132,
    rating: 8.1,
    posterUrl: getImageUrl('movie-poster-4'),
    backdropUrl: getImageUrl('movie-backdrop-1'),
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    status: 'now-playing',
  },
  {
    id: '4',
    title: 'Cybernetic Heist',
    description: 'A team of elite hackers attempts the impossible: to steal a digital consciousness from the world\'s most secure server.',
    genre: ['Action', 'Thriller'],
    duration: 125,
    rating: 7.5,
    posterUrl: getImageUrl('movie-poster-1'),
    backdropUrl: getImageUrl('movie-backdrop-1'),
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    status: 'coming-soon',
  },
  {
    id: '5',
    title: 'The Whispering Woods',
    description: 'A group of friends on a camping trip ignore local legends and find themselves hunted by an ancient entity that lives in the trees.',
    genre: ['Horror'],
    duration: 95,
    rating: 6.8,
    posterUrl: getImageUrl('movie-poster-5'),
    backdropUrl: getImageUrl('movie-backdrop-1'),
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    status: 'coming-soon',
  },
  {
    id: '6',
    title: 'Squeaky\'s Great Adventure',
    description: 'A small mouse with big dreams leaves his quiet home to explore the bustling city, making unlikely friends along the way.',
    genre: ['Animation', 'Family'],
    duration: 89,
    rating: 8.8,
    posterUrl: getImageUrl('movie-poster-6'),
    backdropUrl: getImageUrl('movie-backdrop-3'),
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    status: 'now-playing',
  },
];

export const cities: string[] = ['Ho Chi Minh', 'Hanoi', 'Da Nang'];

export const cinemas: Cinema[] = [
  { id: '1', name: 'Cineplex Diamond', city: 'Ho Chi Minh' },
  { id: '2', name: 'Galaxy Star', city: 'Ho Chi Minh' },
  { id: '3', name: 'National Cinema', city: 'Hanoi' },
  { id: '4', name: 'Lotte Cinema', city: 'Hanoi' },
  { id: '5', name: 'Metiz Cinema', city: 'Da Nang' },
];

export const showtimes: Showtime[] = [
  { id: 'st1', movieId: '1', cinemaId: '1', time: '10:00' },
  { id: 'st2', movieId: '1', cinemaId: '1', time: '13:00' },
  { id: 'st3', movieId: '1', cinemaId: '1', time: '16:00' },
  { id: 'st4', movieId: '1', cinemaId: '1', time: '19:00' },
  { id: 'st5', movieId: '1', cinemaId: '2', time: '11:30' },
  { id: 'st6', movieId: '1', cinemaId: '2', time: '14:30' },
  { id: 'st7', movieId: '2', cinemaId: '3', time: '14:00' },
  { id: 'st8', movieId: '2', cinemaId: '3', time: '18:30' },
  { id: 'st9', movieId: '3', cinemaId: '5', time: '20:00' },
  { id: 'st10', movieId: '6', cinemaId: '1', time: '09:00' },
  { id: 'st11', movieId: '6', cinemaId: '1', time: '11:00' },
];

export const combos: Combo[] = [
  { id: 'c1', name: 'Popcorn Combo', price: 150000, imageUrl: getImageUrl('combo-popcorn'), description: '1 Large Popcorn + 2 Sodas' },
  { id: 'c2', name: 'Nachos Combo', price: 180000, imageUrl: getImageUrl('combo-nachos'), description: '1 Nachos with Cheese + 2 Sodas' },
  { id: 'c3', name: 'Solo Popcorn', price: 80000, imageUrl: getImageUrl('combo-popcorn'), description: '1 Medium Popcorn' },
];

export let bookings: Booking[] = [
    {
        id: 'MV12345',
        movieId: '1',
        cinemaId: '1',
        date: new Date(),
        showtime: showtimes[0],
        seats: ['E5', 'E6'],
        combos: [{ comboId: 'c1', quantity: 1 }],
        totalPrice: 450000,
        userEmail: 'user@example.com',
        userName: 'Test User'
    }
];

export const getGenres = () => {
  const allGenres = movies.flatMap(movie => movie.genre);
  return [...new Set(allGenres)];
};

export const getMovieById = (id: string) => movies.find(movie => movie.id === id);
export const getCinemaById = (id: string) => cinemas.find(cinema => cinema.id === id);
export const getBookingById = (id: string) => bookings.find(booking => booking.id === id);