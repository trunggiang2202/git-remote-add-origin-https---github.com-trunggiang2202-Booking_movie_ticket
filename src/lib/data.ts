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
  {
    id: 'movie-2',
    title: 'The Dark Knight',
    description: 'Khi mối đe dọa được gọi là Joker tàn phá người dân và quan chức Gotham, Batman phải chấp nhận một trong những thách thức tâm lý và thể chất lớn nhất về khả năng chống lại sự bất công.',
    genre: ["Hành động", "Tội phạm", "Kịch tính"],
    duration: 152,
    rating: 9.0,
    posterUrl: PlaceHolderImages.find(p => p.id === 'dark-knight')?.imageUrl || '',
    backdropUrl: PlaceHolderImages.find(p => p.id === 'dark-knight-backdrop')?.imageUrl || '',
    trailerUrl: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    status: 'now-playing',
    ageRating: 'T16',
  },
  {
    id: 'movie-3',
    title: 'Inception',
    description: 'Một tên trộm chuyên đánh cắp bí mật của công ty bằng cách sử dụng công nghệ chia sẻ giấc mơ được giao nhiệm vụ ngược lại là gieo một ý tưởng vào tâm trí của một CEO.',
    genre: ["Hành động", "Phiêu lưu", "Khoa học viễn tưởng"],
    duration: 148,
    rating: 8.8,
    posterUrl: PlaceHolderImages.find(p => p.id === 'inception')?.imageUrl || '',
    backdropUrl: PlaceHolderImages.find(p => p.id === 'inception-backdrop')?.imageUrl || '',
    trailerUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    status: 'now-playing',
    ageRating: 'T13',
  },
  {
    id: 'movie-4',
    title: 'Interstellar',
    description: 'Một nhóm các nhà thám hiểm du hành qua một lỗ sâu trong không gian với nỗ lực đảm bảo sự sống còn của nhân loại.',
    genre: ["Phiêu lưu", "Kịch tính", "Khoa học viễn tưởng"],
    duration: 169,
    rating: 8.6,
    posterUrl: PlaceHolderImages.find(p => p.id === 'interstellar')?.imageUrl || '',
    backdropUrl: PlaceHolderImages.find(p => p.id === 'interstellar-backdrop')?.imageUrl || '',
    trailerUrl: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
    status: 'coming-soon',
    ageRating: 'T13',
  },
    {
    id: 'movie-5',
    title: 'Ký Sinh Trùng',
    description: 'Lòng tham và sự phân biệt giai cấp đe dọa mối quan hệ cộng sinh mới được hình thành giữa gia đình Park giàu có và gia đình Kim nghèo khó.',
    genre: ["Kịch tính", "Hài"],
    duration: 132,
    rating: 8.6,
    posterUrl: PlaceHolderImages.find(p => p.id === 'parasite')?.imageUrl || '',
    backdropUrl: PlaceHolderImages.find(p => p.id === 'parasite-backdrop')?.imageUrl || '',
    trailerUrl: 'https://www.youtube.com/watch?v=5xH0HfJCLl0',
    status: 'now-playing',
    ageRating: 'T18',
  },
  {
    id: 'movie-6',
    title: 'Vùng Đất Linh Hồn',
    description: 'Trong quá trình chuyển đến một khu phố mới, một cô bé 10 tuổi u sầu lang thang vào một thế giới được cai trị bởi các vị thần, phù thủy và linh hồn, và nơi con người bị biến thành quái vật.',
    genre: ["Hoạt hình", "Phiêu lưu", "Gia đình"],
    duration: 125,
    rating: 8.6,
    posterUrl: PlaceHolderImages.find(p => p.id === 'spirited-away')?.imageUrl || '',
    backdropUrl: PlaceHolderImages.find(p => p.id === 'spirited-away-backdrop')?.imageUrl || '',
    trailerUrl: 'https://www.youtube.com/watch?v=ByXuk9QqQkk',
    status: 'coming-soon',
    ageRating: 'T0',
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
    { id: 'st-6', movieId: 'movie-2', cinemaId: 'cinema-2', time: '19:00' },
    { id: 'st-7', movieId: 'movie-2', cinemaId: 'cinema-2', time: '21:30', dayOffset: 1 },
    { id: 'st-8', movieId: 'movie-2', cinemaId: 'cinema-5', time: '20:00' },
    { id: 'st-9', movieId: 'movie-3', cinemaId: 'cinema-3', time: '18:30' },
    { id: 'st-10', movieId: 'movie-3', cinemaId: 'cinema-3', time: '21:15', dayOffset: 2 },
    { id: 'st-11', movieId: 'movie-3', cinemaId: 'cinema-6', time: '19:45' },
    { id: 'st-12', movieId: 'movie-5', cinemaId: 'cinema-1', time: '17:00' },
    { id: 'st-13', movieId: 'movie-5', cinemaId: 'cinema-1', time: '19:30', dayOffset: 1 },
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

// Helper functions to get data by ID
export const getMovieById = (id: string) => MOVIES.find(movie => movie.id === id);
export const getCinemaById = (id: string) => cinemas.find(cinema => cinema.id === id);
export const getShowtimeById = (id: string) => showtimes.find(st => st.id === id);
