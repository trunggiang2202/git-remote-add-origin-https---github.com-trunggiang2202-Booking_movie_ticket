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

const getImageUrl = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const GENRES = ["Action", "Adventure", "Animation", "Comedy", "Drama", "Fantasy", "Horror", "Romance", "Sci-Fi", "Thriller"];

export const MOVIES: Movie[] = [
  {
    id: '1',
    title: "Avengers: Endgame",
    posterUrl: getImageUrl("avengers"),
    trailerUrl: "https://youtube.com",
    genre: ["Action", "Sci-Fi", "Adventure"],
    duration: 181,
    ageRating: "T13",
    description: "Sau sự kiện tàn khốc, các Avengers tập hợp lần cuối để đảo ngược những gì Thanos đã làm.",
    status: "now-playing",
    rating: 8.4,
    backdropUrl: getImageUrl("avengers-backdrop"),
  },
  {
    id: '2',
    title: "The Dark Knight",
    posterUrl: getImageUrl("dark-knight"),
    trailerUrl: "https://youtube.com",
    genre: ["Action", "Crime", "Drama"],
    duration: 152,
    ageRating: "T16",
    description: "Batman phải đối mặt với kẻ thù nguy hiểm nhất - Joker, người muốn nhấn chìm Gotham.",
    status: "now-playing",
    rating: 9.0,
    backdropUrl: getImageUrl("dark-knight-backdrop"),
  },
  {
    id: '3',
    title: "Inception",
    posterUrl: getImageUrl("inception"),
    trailerUrl: "https://youtube.com",
    genre: ["Action", "Sci-Fi", "Thriller"],
    duration: 148,
    ageRating: "T13",
    description: "Một tên trộm chuyên đánh cắp bí mật từ tiềm thức trong giấc mơ.",
    status: "now-playing",
    rating: 8.8,
    backdropUrl: getImageUrl("inception-backdrop"),
  },
  {
    id: '4',
    title: "Interstellar",
    posterUrl: getImageUrl("interstellar"),
    trailerUrl: "https://youtube.com",
    genre: ["Sci-Fi", "Drama", "Adventure"],
    duration: 169,
    ageRating: "T13",
    description: "Một nhóm thám hiểm du hành qua lỗ sâu để tìm kiếm hành tinh mới.",
    status: "coming-soon",
    rating: 8.6,
    backdropUrl: getImageUrl("interstellar-backdrop"),
  },
  {
    id: '5',
    title: "Parasite",
    posterUrl: getImageUrl("parasite"),
    trailerUrl: "https://youtube.com",
    genre: ["Drama", "Thriller"],
    duration: 132,
    ageRating: "T16",
    description: "Câu chuyện về gia đình nghèo khó xâm nhập vào cuộc sống của một gia đình giàu có.",
    status: "now-playing",
    rating: 8.5,
    backdropUrl: getImageUrl("parasite-backdrop"),
  },
  {
    id: '6',
    title: "Spirited Away",
    posterUrl: getImageUrl("spirited-away"),
    trailerUrl: "https://youtube.com",
    genre: ["Animation", "Fantasy", "Adventure"],
    duration: 125,
    ageRating: "P",
    description: "Một cô gái nhỏ bước vào thế giới thần linh và phải tìm cách cứu cha mẹ.",
    status: "coming-soon",
    rating: 8.6,
    backdropUrl: getImageUrl("spirited-away-backdrop"),
  },
  {
    id: '7',
    title: "The Shawshank Redemption",
    posterUrl: getImageUrl("shawshank"),
    trailerUrl: "https://youtube.com",
    genre: ["Drama"],
    duration: 142,
    ageRating: "T16",
    description: "Câu chuyện về tình bạn và hy vọng của hai tù nhân trong nhà tù Shawshank.",
    status: "now-playing",
    rating: 9.3,
    backdropUrl: getImageUrl("shawshank-backdrop"),
  },
  {
    id: '8',
    title: "The Matrix",
    posterUrl: getImageUrl("matrix"),
    trailerUrl: "https://youtube.com",
    genre: ["Action", "Sci-Fi"],
    duration: 136,
    ageRating: "T16",
    description: "Một hacker khám phá ra sự thật đằng sau thực tại và tham gia cuộc chiến.",
    status: "coming-soon",
    rating: 8.7,
    backdropUrl: getImageUrl("matrix-backdrop"),
  }
];

// Keep old data for compatibility with other pages
export const movies: Movie[] = MOVIES;
export const getGenres = () => GENRES;

export const cities: string[] = ['Ho Chi Minh', 'Hanoi', 'Da Nang'];

export const cinemas: Cinema[] = [
  { id: '1', name: 'Cineplex Diamond', city: 'Ho Chi Minh' },
  { id: '2', name: 'Galaxy Star', city: 'Ho Chi Minh' },
  { id: '3', name: 'National Cinema', city: 'Hanoi' },
  { id: '4', name: 'Lotte Cinema', city: 'Hanoi' },
  { id: '5', name: 'Metiz Cinema', city: 'Da Nang' },
];

export const showtimes: Showtime[] = [
    { id: 'st1', movieId: '1', cinemaId: '1', time: '10:00', dayOffset: 0 },
    { id: 'st2', movieId: '1', cinemaId: '1', time: '13:00', dayOffset: 0 },
    { id: 'st3', movieId: '1', cinemaId: '1', time: '16:00', dayOffset: 1 },
    { id: 'st4', movieId: '1', cinemaId: '1', time: '19:00', dayOffset: 1 },
    { id: 'st5', movieId: '1', cinemaId: '2', time: '11:30', dayOffset: 0 },
    { id: 'st6', movieId: '1', cinemaId: '2', time: '14:30', dayOffset: 0 },
    { id: 'st7', movieId: '2', cinemaId: '3', time: '14:00', dayOffset: 0 },
    { id: 'st8', movieId: '2', cinemaId: '3', time: '18:30', dayOffset: 1 },
    { id: 'st9', movieId: '3', cinemaId: '5', time: '20:00', dayOffset: 0 },
    { id: 'st10', movieId: '5', cinemaId: '1', time: '21:00', dayOffset: 0 },
    { id: 'st11', movieId: '5', cinemaId: '2', time: '22:00', dayOffset: 1 },
    { id: 'st12', movieId: '7', cinemaId: '3', time: '17:00', dayOffset: 0 },
    { id: 'st13', movieId: '7', cinemaId: '4', time: '19:30', dayOffset: 0 },
  ];

export const combos: Combo[] = [
  { id: 'c1', name: 'Popcorn Combo', price: 150000, imageUrl: getImageUrl('combo-popcorn'), description: '1 Large Popcorn + 2 Sodas' },
  { id: 'c2', name: 'Nachos Combo', price: 180000, imageUrl: getImageUrl('combo-nachos'), description: '1 Nachos with Cheese + 2 Sodas' },
  { id: 'c3', name: 'Solo Popcorn', price: 80000, imageUrl: getImageUrl('combo-popcorn-solo'), description: '1 Medium Popcorn' },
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


export const getMovieById = (id: string) => MOVIES.find(movie => movie.id === id);
export const getCinemaById = (id: string) => cinemas.find(cinema => cinema.id === id);
export const getShowtimeById = (id: string) => showtimes.find(st => st.id === id);
export const getBookingById = (id: string) => bookings.find(booking => booking.id === id);
