'use client';
import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Search, Play, Ticket, X, ChevronDown, Film, Building, Calendar, Clock, Armchair, MapPin, Loader } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { MOVIES, GENRES, Movie, cinemas, showtimes as allShowtimes, cities } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { SeatSelection } from '@/components/booking/seat-selection';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const MovieCard = ({ movie, onBookClick }: { movie: Movie, onBookClick: (movieId: string) => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group cursor-pointer transition-all duration-300 ease-out"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        zIndex: isHovered ? 10 : 1
      }}
    >
      <div className="relative overflow-hidden rounded-xl border">
        <Image
          src={movie.posterUrl}
          alt={movie.title}
          width={400}
          height={600}
          className="w-full h-80 object-cover"
        />
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-3">
          <h3 className="text-white font-semibold text-base line-clamp-1">{movie.title}</h3>
          <div className="flex items-center gap-2 text-xs text-gray-300 mt-1">
            <span>{movie.duration} phút</span>
            <span>•</span>
            <span className="flex items-center gap-1">⭐ {movie.rating}</span>
          </div>
        </div>
        
        <div
          className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="text-lg font-bold mb-2">{movie.title}</h3>
            
            <div className="flex flex-wrap gap-1.5 mb-2">
              {movie.genre.slice(0, 3).map(genre => (
                <span key={genre} className="text-xs bg-primary/80 px-2 py-0.5 rounded-full font-medium">
                  {genre}
                </span>
              ))}
            </div>
            
            <div className="text-xs mb-2 text-gray-300">
              {movie.duration} phút • {movie.ageRating} • ⭐ {movie.rating}
            </div>
            
            <p className="text-xs text-gray-300 mb-3 line-clamp-2">
              {movie.description}
            </p>
            
            <div className="flex gap-2">
              <Button asChild variant="outline" className="flex-1 text-black hover:text-black">
                <a href={movie.trailerUrl} target="_blank" rel="noopener noreferrer">
                  <Play size={14} />
                  Trailer
                </a>
              </Button>
              <button onClick={() => onBookClick(movie.id)} className="flex-1 flex items-center justify-center gap-1.5 bg-primary hover:bg-primary/90 px-3 py-2 rounded-lg text-xs font-semibold transition">
                <Ticket size={14} />
                Đặt vé
              </button>
            </div>
          </div>
        </div>

        {movie.status === "coming-soon" && (
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2.5 py-1 rounded-full text-xs font-bold">
            Sắp chiếu
          </div>
        )}

        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 border border-white/20 text-white">
          ⭐ {movie.rating}
        </div>
      </div>
    </div>
  );
};

const QuickBook = ({ selectedMovie, onMovieChange }: { selectedMovie: string | undefined, onMovieChange: (movieId: string) => void }) => {
    const router = useRouter();
    const { toast } = useToast();
    const [selectedCity, setSelectedCity] = useState<string | undefined>();
    const [selectedCinema, setSelectedCinema] = useState<string | undefined>();
    const [selectedDate, setSelectedDate] = useState<string | undefined>();
    const [selectedShowtime, setSelectedShowtime] = useState<string | undefined>();
    const [isSeatModalOpen, setIsSeatModalOpen] = useState(false);
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
    const [totalPrice, setTotalPrice] = useState(0);

    const availableShowtimes = allShowtimes.filter(s => s.movieId === selectedMovie && s.cinemaId === selectedCinema);
    const availableCinemas = cinemas.filter(c => c.city === selectedCity);
    
    const uniqueDates = Array.from(
      new Set(
        allShowtimes
          .filter(s => s.movieId === selectedMovie && s.cinemaId === selectedCinema)
          .map(s => {
            const date = new Date();
            if (s.dayOffset) {
              date.setDate(date.getDate() + s.dayOffset);
            }
            return date.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
          })
      )
    );

    useEffect(() => {
        setSelectedCity(undefined);
        setSelectedCinema(undefined);
        setSelectedDate(undefined);
        setSelectedShowtime(undefined);
    }, [selectedMovie]);

    useEffect(() => {
        setSelectedCinema(undefined);
        setSelectedDate(undefined);
        setSelectedShowtime(undefined);
    }, [selectedCity]);


    useEffect(() => {
        setSelectedDate(undefined);
        setSelectedShowtime(undefined);
    }, [selectedCinema]);

    useEffect(() => {
        setSelectedShowtime(undefined);
    }, [selectedDate]);

    const handleShowtimeSelect = (showtimeId: string) => {
        if(!showtimeId) return;
        setSelectedShowtime(showtimeId);
        setIsSeatModalOpen(true);
    };

     const handleProceedToBooking = () => {
      if (selectedSeats.length === 0) {
          toast({
              variant: 'destructive',
              title: 'Vui lòng chọn ít nhất một ghế',
          });
          return;
      }
      setIsSeatModalOpen(false);
  
      const params = new URLSearchParams();
      params.set('movieId', selectedMovie || '');
      params.set('cinemaId', selectedCinema || '');
      params.set('showtimeId', selectedShowtime || '');
      params.set('seats', selectedSeats.join(','));
      params.set('price', totalPrice.toString());
  
      router.push(`/checkout?${params.toString()}`);
  };

    const QuickSelectItem = ({ icon: Icon, children, ...props }: { icon: React.ElementType, children: React.ReactNode } & React.ComponentProps<typeof Select>) => (
        <div className="flex items-center gap-3 text-foreground flex-1 min-w-[150px] relative">
            <Icon className="w-5 h-5 text-primary absolute left-3 top-1/2 -translate-y-1/2 z-10" />
            <Select {...props}>
                {children}
            </Select>
        </div>
    );

    const movie = MOVIES.find(m => m.id === selectedMovie);

    return (
        <>
            <div className={cn(
              "my-8 max-w-6xl mx-auto p-4 rounded-xl transition-all duration-300",
              selectedMovie && "border-2 border-primary shadow-lg shadow-primary/20"
            )}>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 w-full">
                    <QuickSelectItem icon={Film} value={selectedMovie} onValueChange={onMovieChange}>
                        <SelectTrigger className="w-full bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10"><SelectValue placeholder="Chọn phim" /></SelectTrigger>
                        <SelectContent>
                            {MOVIES.filter(m => m.status === 'now-playing').map(movie => (
                                <SelectItem key={movie.id} value={movie.id}>{movie.title}</SelectItem>
                            ))}
                        </SelectContent>
                    </QuickSelectItem>

                    <QuickSelectItem icon={MapPin} value={selectedCity} onValueChange={setSelectedCity}>
                        <SelectTrigger className="w-full bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10" disabled={!selectedMovie}><SelectValue placeholder="Chọn thành phố" /></SelectTrigger>
                        <SelectContent>
                            {cities.map(city => (
                                <SelectItem key={city} value={city}>{city}</SelectItem>
                            ))}
                        </SelectContent>
                    </QuickSelectItem>

                    <QuickSelectItem icon={Building} value={selectedCinema} onValueChange={setSelectedCinema}>
                        <SelectTrigger className="w-full bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10" disabled={!selectedCity}><SelectValue placeholder="Chọn rạp" /></SelectTrigger>
                        <SelectContent>
                            {availableCinemas.map(cinema => (
                                <SelectItem key={cinema.id} value={cinema.id}>{cinema.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </QuickSelectItem>

                    <QuickSelectItem icon={Calendar} value={selectedDate} onValueChange={setSelectedDate}>
                        <SelectTrigger className="w-full bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10" disabled={!selectedMovie || !selectedCinema}><SelectValue placeholder="Chọn ngày" /></SelectTrigger>
                        <SelectContent>
                        {uniqueDates.length > 0 ? uniqueDates.map(date => (
                            <SelectItem key={date} value={date}>{date}</SelectItem>
                        )) : <SelectItem value="no-dates" disabled>Không có ngày chiếu</SelectItem>}
                        </SelectContent>
                    </QuickSelectItem>

                    <QuickSelectItem icon={Clock} value={selectedShowtime} onValueChange={handleShowtimeSelect}>
                        <SelectTrigger className="w-full bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10" disabled={!selectedDate}><SelectValue placeholder="Chọn suất" /></SelectTrigger>
                        <SelectContent>
                            {availableShowtimes
                                .filter(st => {
                                    const date = new Date();
                                    if (st.dayOffset) {
                                        date.setDate(date.getDate() + st.dayOffset);
                                    }
                                    return date.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) === selectedDate;
                                })
                                .map(st => (
                                <SelectItem key={st.id} value={st.id}>{st.time}</SelectItem>
                            ))}
                        </SelectContent>
                    </QuickSelectItem>
                </div>
            </div>
            <Dialog open={isSeatModalOpen} onOpenChange={setIsSeatModalOpen}>
                <DialogContent className="max-w-4xl bg-background border text-foreground">
                    <DialogHeader className="text-center">
                        <DialogTitle className="text-2xl flex items-center justify-center">
                            <Ticket className="mr-3 text-primary" />
                            Chọn Ghế - {movie?.title}
                        </DialogTitle>
                         <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                            <X className="h-4 w-4" />
                            <span className="sr-only">Close</span>
                        </DialogClose>
                    </DialogHeader>
                    <div className="my-4">
                        <SeatSelection onSeatsChange={(seats, price) => {
                            setSelectedSeats(seats);
                            setTotalPrice(price || 0);
                        }} />
                    </div>
                    <div className="flex justify-between items-center bg-muted/50 p-4 rounded-b-lg -m-6 mt-6">
                        <div className="flex items-center gap-2">
                            <Armchair className="text-primary"/>
                            <span className="font-bold text-lg">{selectedSeats.length} ghế đã chọn</span>
                            <span className="text-sm text-muted-foreground">({totalPrice.toLocaleString('vi-VN')}đ)</span>
                        </div>
                        <Button onClick={handleProceedToBooking} disabled={selectedSeats.length === 0}>
                            Tiếp tục <Ticket className="ml-2"/>
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};


const MovieBookingHome = () => {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get('q') || '';
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'now-playing' | 'coming-soon'>('now-playing');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [genreDropdownOpen, setGenreDropdownOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const quickBookRef = useRef<HTMLDivElement>(null);
  const [quickBookMovie, setQuickBookMovie] = useState<string | undefined>();
  const [isBookingFocus, setIsBookingFocus] = useState(false);

  const handleBookClick = (movieId: string) => {
    setQuickBookMovie(movieId);
    setIsBookingFocus(true);
    toast({
        title: "Chọn phim thành công",
        description: "Phim quý khách chọn đã được cập nhật trên thanh Booking. Vui lòng chọn rạp và suất chiếu.",
        variant: "success",
    });
    quickBookRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  
  useEffect(() => {
    if (isBookingFocus) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function to restore scrolling when component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isBookingFocus]);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => setLoading(false), 500);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setGenreDropdownOpen(false);
      }
    };

    if (genreDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [genreDropdownOpen]);

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter(g => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    // Clearing search term will be handled by header component
  };

  const filteredMovies = MOVIES.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = movie.status === selectedTab;
    const matchesGenre = selectedGenres.length === 0 || 
      movie.genre.some(g => selectedGenres.includes(g));
    
    return matchesSearch && matchesTab && matchesGenre;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
       {isBookingFocus && (
        <div 
          className="fixed inset-0 bg-black/60 z-30" 
          onClick={() => setIsBookingFocus(false)}
        />
      )}

      <div 
        ref={quickBookRef}
        className={cn(
          "bg-muted/50 border-b transition-all duration-300",
          isBookingFocus && "relative z-40 bg-background rounded-xl"
        )}
      >
        <div className="container mx-auto px-4 py-5 relative">
          {isBookingFocus && (
              <button 
                onClick={() => setIsBookingFocus(false)}
                className="absolute -top-2 -right-2 z-50 bg-primary text-primary-foreground rounded-full p-1.5 hover:bg-primary/80 transition-transform hover:scale-110"
                aria-label="Đóng"
              >
                  <X size={20}/>
              </button>
          )}
          <QuickBook selectedMovie={quickBookMovie} onMovieChange={setQuickBookMovie} />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
            <div className="flex items-center gap-3 flex-wrap">
                <div className="flex gap-2">
                <button
                    onClick={() => setSelectedTab('now-playing')}
                    className={`px-5 py-2 rounded-lg font-medium transition text-sm ${
                    selectedTab === 'now-playing'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card text-foreground hover:bg-accent border'
                    }`}
                >
                    Đang chiếu
                </button>
                <button
                    onClick={() => setSelectedTab('coming-soon')}
                    className={`px-5 py-2 rounded-lg font-medium transition text-sm ${
                    selectedTab === 'coming-soon'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card text-foreground hover:bg-accent border'
                    }`}
                >
                    Sắp chiếu
                </button>
                </div>

                <div className="relative" ref={dropdownRef}>
                <button
                    onClick={() => setGenreDropdownOpen(!genreDropdownOpen)}
                    className="flex items-center gap-2 px-4 py-2 bg-card hover:bg-accent rounded-lg font-medium transition text-sm border"
                >
                    <span className="text-foreground">
                    Thể loại
                    {selectedGenres.length > 0 && (
                        <span className="ml-2 px-2 py-0.5 bg-primary rounded-full text-xs text-primary-foreground">
                        {selectedGenres.length}
                        </span>
                    )}
                    </span>
                    <ChevronDown size={16} className={`transition-transform text-muted-foreground ${genreDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {genreDropdownOpen && (
                    <div className="absolute top-full mt-2 left-0 w-64 bg-card rounded-xl shadow-lg border max-h-80 overflow-y-auto z-30">
                    <div className="p-2">
                        {GENRES.map(genre => (
                        <label
                            key={genre}
                            className="flex items-center gap-3 px-3 py-2.5 hover:bg-accent rounded-lg cursor-pointer transition"
                        >
                            <input
                            type="checkbox"
                            checked={selectedGenres.includes(genre)}
                            onChange={() => toggleGenre(genre)}
                            className="w-4 h-4 rounded border-border text-primary focus:ring-primary focus:ring-offset-card bg-card"
                            />
                            <span className="text-sm text-foreground">{genre}</span>
                        </label>
                        ))}
                    </div>
                    {selectedGenres.length > 0 && (
                        <div className="border-t p-2">
                        <button
                            onClick={clearFilters}
                            className="w-full px-3 py-2 text-sm text-destructive hover:bg-accent rounded-lg transition"
                        >
                            Xóa tất cả bộ lọc
                        </button>
                        </div>
                    )}
                    </div>
                )}
                </div>

                {selectedGenres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {selectedGenres.map(genre => (
                    <span
                        key={genre}
                        className="flex items-center gap-1.5 px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-medium"
                    >
                        {genre}
                        <button
                        onClick={() => toggleGenre(genre)}
                        className="hover:bg-primary/80 rounded-full p-0.5 transition"
                        >
                        <X size={14} />
                        </button>
                    </span>
                    ))}
                </div>
                )}
            </div>
        </div>

        {loading ? (
            <div className="flex justify-center items-center py-20">
                <Loader className="w-12 h-12 animate-spin text-primary" />
            </div>
        ) : filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} onBookClick={handleBookClick} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block p-4 bg-muted rounded-full mb-4 border">
              <Film size={48} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-lg">Không có dữ liệu phim để hiển thị.</p>
            <p className="text-sm text-muted-foreground mt-2">Vui lòng kết nối với back-end để tải dữ liệu.</p>
          </div>
        )}
      </div>
    </div>
  );
};


export default function MovieBookingPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <MovieBookingHome />
        </Suspense>
    )
}

    