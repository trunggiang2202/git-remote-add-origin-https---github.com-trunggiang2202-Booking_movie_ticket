'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Search, Play, Ticket, X, ChevronDown, Film, Building, Calendar, Clock, Armchair, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { MOVIES, GENRES, Movie, cinemas, showtimes as allShowtimes, cities } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { SeatSelection } from '@/components/booking/seat-selection';
import { useToast } from '@/hooks/use-toast';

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
      <div className="relative overflow-hidden rounded-xl shadow-2xl border border-gray-800">
        <Image
          src={movie.posterUrl}
          alt={movie.title}
          width={400}
          height={600}
          className="w-full h-80 object-cover"
        />
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-3">
          <h3 className="text-white font-semibold text-base line-clamp-1">{movie.title}</h3>
          <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
            <span>{movie.duration} phút</span>
            <span>•</span>
            <span className="flex items-center gap-1">⭐ {movie.rating}</span>
          </div>
        </div>
        
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black via-black/95 to-black/80 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="text-lg font-bold mb-2">{movie.title}</h3>
            
            <div className="flex flex-wrap gap-1.5 mb-2">
              {movie.genre.slice(0, 3).map(genre => (
                <span key={genre} className="text-xs bg-red-600/80 px-2 py-0.5 rounded-full font-medium">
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
              <a href={movie.trailerUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 bg-gray-800/90 hover:bg-gray-700 backdrop-blur-sm px-3 py-2 rounded-lg text-xs font-semibold transition border border-gray-700">
                <Play size={14} />
                Trailer
              </a>
              <button onClick={() => onBookClick(movie.id)} className="flex-1 flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg text-xs font-semibold transition shadow-lg shadow-red-600/50">
                <Ticket size={14} />
                Đặt vé
              </button>
            </div>
          </div>
        </div>

        {movie.status === "coming-soon" && (
          <div className="absolute top-3 right-3 bg-red-600 text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-lg">
            Sắp chiếu
          </div>
        )}

        <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 border border-gray-800">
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
        <div className="flex items-center gap-3 text-white flex-1 min-w-[150px] relative">
            <Icon className="w-5 h-5 text-primary absolute left-3 top-1/2 -translate-y-1/2 z-10" />
            <Select {...props}>
                {children}
            </Select>
        </div>
    );

    const movie = MOVIES.find(m => m.id === selectedMovie);

    return (
        <>
            <div className="my-8 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 w-full">
                    <QuickSelectItem icon={Film} value={selectedMovie} onValueChange={onMovieChange}>
                        <SelectTrigger className="w-full border-input bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10"><SelectValue placeholder="Chọn phim" /></SelectTrigger>
                        <SelectContent>
                            {MOVIES.filter(m => m.status === 'now-playing').map(movie => (
                                <SelectItem key={movie.id} value={movie.id}>{movie.title}</SelectItem>
                            ))}
                        </SelectContent>
                    </QuickSelectItem>

                    <QuickSelectItem icon={MapPin} value={selectedCity} onValueChange={setSelectedCity}>
                        <SelectTrigger className="w-full border-input bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10" disabled={!selectedMovie}><SelectValue placeholder="Chọn thành phố" /></SelectTrigger>
                        <SelectContent>
                            {cities.map(city => (
                                <SelectItem key={city} value={city}>{city}</SelectItem>
                            ))}
                        </SelectContent>
                    </QuickSelectItem>

                    <QuickSelectItem icon={Building} value={selectedCinema} onValueChange={setSelectedCinema}>
                        <SelectTrigger className="w-full border-input bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10" disabled={!selectedCity}><SelectValue placeholder="Chọn rạp" /></SelectTrigger>
                        <SelectContent>
                            {availableCinemas.map(cinema => (
                                <SelectItem key={cinema.id} value={cinema.id}>{cinema.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </QuickSelectItem>

                    <QuickSelectItem icon={Calendar} value={selectedDate} onValueChange={setSelectedDate}>
                        <SelectTrigger className="w-full border-input bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10" disabled={!selectedMovie || !selectedCinema}><SelectValue placeholder="Chọn ngày" /></SelectTrigger>
                        <SelectContent>
                        {uniqueDates.length > 0 ? uniqueDates.map(date => (
                            <SelectItem key={date} value={date}>{date}</SelectItem>
                        )) : <SelectItem value="no-dates" disabled>Không có ngày chiếu</SelectItem>}
                        </SelectContent>
                    </QuickSelectItem>

                    <QuickSelectItem icon={Clock} value={selectedShowtime} onValueChange={handleShowtimeSelect}>
                        <SelectTrigger className="w-full border-input bg-card text-card-foreground hover:bg-accent/50 focus:ring-primary pl-10" disabled={!selectedDate}><SelectValue placeholder="Chọn suất" /></SelectTrigger>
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
                <DialogContent className="max-w-4xl bg-gray-900 border-gray-800 text-white">
                    <DialogHeader className="text-center">
                        <DialogTitle className="text-2xl flex items-center justify-center">
                            <Ticket className="mr-3 text-primary" />
                            Chọn Ghế - {movie?.title}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="my-4">
                        <SeatSelection onSeatsChange={(seats, price) => {
                            setSelectedSeats(seats);
                            setTotalPrice(price || 0);
                        }} />
                    </div>
                    <div className="flex justify-between items-center bg-gray-800 p-4 rounded-b-lg -m-6 mt-6">
                        <div className="flex items-center gap-2">
                            <Armchair className="text-primary"/>
                            <span className="font-bold text-lg">{selectedSeats.length} ghế đã chọn</span>
                            <span className="text-sm text-gray-400">({totalPrice.toLocaleString('vi-VN')}đ)</span>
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
  const [searchTerm, setSearchTerm] = useState('');
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'now-playing' | 'coming-soon'>('now-playing');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [genreDropdownOpen, setGenreDropdownOpen] = useState(false);
  const [ticketLookupOpen, setTicketLookupOpen] = useState(false);
  const [lookupStep, setLookupStep] = useState('email');
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupDateFrom, setLookupDateFrom] = useState('');
  const [lookupDateTo, setLookupDateTo] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [quickBookMovie, setQuickBookMovie] = useState<string | undefined>();

  const handleBookClick = (movieId: string) => {
    setQuickBookMovie(movieId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    setSearchTerm('');
  };

  const handleSendOTP = () => {
    if (!lookupEmail || !lookupDateFrom || !lookupDateTo) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }
    setLookupStep('otp');
  };

  const handleVerifyOTP = () => {
    if (!otpCode || otpCode.length !== 6) {
      alert('Vui lòng nhập mã OTP 6 số');
      return;
    }
    // In a real app, you would verify the OTP here.
    setLookupStep('success');
  };

  const closeLookupModal = () => {
    setTicketLookupOpen(false);
    setTimeout(() => {
      setLookupStep('email');
      setLookupEmail('');
      setLookupDateFrom('');
      setLookupDateTo('');
      setOtpCode('');
    }, 300);
  };

  const filteredMovies = MOVIES.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = movie.status === selectedTab;
    const matchesGenre = selectedGenres.length === 0 || 
      movie.genre.some(g => selectedGenres.includes(g));
    
    return matchesSearch && matchesTab && matchesGenre;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="bg-gradient-to-b from-red-950/30 to-black backdrop-blur-sm shadow-2xl sticky top-0 z-20 border-b border-red-900/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-red-600 p-2 rounded-lg shadow-lg shadow-red-600/50">
                <Film className="text-white" size={24} />
              </div>
              <h1 className="text-2xl font-bold text-white">
                Cinema<span className="text-red-600">Booking</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <div 
                  className={`flex items-center transition-all duration-300 ${
                    searchExpanded ? 'w-64' : 'w-10'
                  }`}
                >
                  {searchExpanded && (
                    <input
                      type="text"
                      placeholder="Tìm kiếm phim..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onBlur={() => {
                        if (!searchTerm) setSearchExpanded(false);
                      }}
                      autoFocus
                      className="w-full pl-3 pr-10 py-2 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                    />
                  )}
                  <button
                    onClick={() => setSearchExpanded(!searchExpanded)}
                    className={`${searchExpanded ? 'absolute right-2' : ''} p-2 bg-gray-900 hover:bg-gray-800 rounded-lg transition border border-gray-800`}
                  >
                    <Search size={18} className="text-gray-400" />
                  </button>
                </div>
              </div>

              <button
                onClick={() => setTicketLookupOpen(true)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition font-medium text-sm shadow-lg shadow-red-600/30"
              >
                Tra cứu vé
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-gradient-to-b from-black to-gray-950 border-b border-gray-900">
        <div className="container mx-auto px-4 py-5">
          <QuickBook selectedMovie={quickBookMovie} onMovieChange={setQuickBookMovie} />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 bg-gradient-to-b from-gray-950 to-black">
        <div className="mb-8">
            <div className="flex items-center gap-3 flex-wrap">
                <div className="flex gap-2">
                <button
                    onClick={() => setSelectedTab('now-playing')}
                    className={`px-5 py-2 rounded-lg font-medium transition text-sm ${
                    selectedTab === 'now-playing'
                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                        : 'bg-gray-900 text-gray-400 hover:bg-gray-800 border border-gray-800'
                    }`}
                >
                    Đang chiếu
                </button>
                <button
                    onClick={() => setSelectedTab('coming-soon')}
                    className={`px-5 py-2 rounded-lg font-medium transition text-sm ${
                    selectedTab === 'coming-soon'
                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                        : 'bg-gray-900 text-gray-400 hover:bg-gray-800 border border-gray-800'
                    }`}
                >
                    Sắp chiếu
                </button>
                </div>

                <div className="relative" ref={dropdownRef}>
                <button
                    onClick={() => setGenreDropdownOpen(!genreDropdownOpen)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 rounded-lg font-medium transition text-sm border border-gray-800"
                >
                    <span className="text-gray-300">
                    Thể loại
                    {selectedGenres.length > 0 && (
                        <span className="ml-2 px-2 py-0.5 bg-red-600 rounded-full text-xs text-white shadow-lg">
                        {selectedGenres.length}
                        </span>
                    )}
                    </span>
                    <ChevronDown size={16} className={`transition-transform text-gray-400 ${genreDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {genreDropdownOpen && (
                    <div className="absolute top-full mt-2 left-0 w-64 bg-gray-900 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-800 max-h-80 overflow-y-auto z-30">
                    <div className="p-2">
                        {GENRES.map(genre => (
                        <label
                            key={genre}
                            className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-800 rounded-lg cursor-pointer transition"
                        >
                            <input
                            type="checkbox"
                            checked={selectedGenres.includes(genre)}
                            onChange={() => toggleGenre(genre)}
                            className="w-4 h-4 rounded border-gray-700 text-red-600 focus:ring-red-600 focus:ring-offset-gray-900 bg-gray-800"
                            />
                            <span className="text-sm text-gray-300">{genre}</span>
                        </label>
                        ))}
                    </div>
                    {selectedGenres.length > 0 && (
                        <div className="border-t border-gray-800 p-2">
                        <button
                            onClick={clearFilters}
                            className="w-full px-3 py-2 text-sm text-red-500 hover:bg-gray-800 rounded-lg transition"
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
                        className="flex items-center gap-1.5 px-3 py-1 bg-red-600 rounded-full text-sm font-medium shadow-lg"
                    >
                        {genre}
                        <button
                        onClick={() => toggleGenre(genre)}
                        className="hover:bg-red-700 rounded-full p-0.5 transition"
                        >
                        <X size={14} />
                        </button>
                    </span>
                    ))}
                </div>
                )}
            </div>
        </div>

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} onBookClick={handleBookClick} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block p-4 bg-gray-900 rounded-full mb-4 border border-gray-800">
              <Film size={48} className="text-gray-600" />
            </div>
            <p className="text-gray-400 text-lg">Không tìm thấy phim nào phù hợp</p>
            <button
              onClick={clearFilters}
              className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition text-sm font-medium shadow-lg shadow-red-600/30"
            >
              Xóa bộ lọc
            </button>
          </div>
        )}
      </div>

      {ticketLookupOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 w-full max-w-md overflow-hidden">
            <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Ticket size={24} className="text-white" />
                <h2 className="text-xl font-bold text-white">Tra cứu vé</h2>
              </div>
              <button
                onClick={closeLookupModal}
                className="p-1 hover:bg-white/20 rounded-lg transition"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            <div className="p-6">
              {lookupStep === 'email' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email đặt vé
                    </label>
                    <input
                      type="email"
                      value={lookupEmail}
                      onChange={(e) => setLookupEmail(e.target.value)}
                      placeholder="example@email.com"
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Từ ngày
                      </label>
                      <input
                        type="date"
                        value={lookupDateFrom}
                        onChange={(e) => setLookupDateFrom(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Đến ngày
                      </label>
                      <input
                        type="date"
                        value={lookupDateTo}
                        onChange={(e) => setLookupDateTo(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSendOTP}
                    className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition font-semibold text-white shadow-lg shadow-red-600/30 mt-2"
                  >
                    Gửi mã OTP
                  </button>
                </div>
              )}

              {lookupStep === 'otp' && (
                <div className="space-y-4">
                  <div className="text-center mb-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600/20 rounded-full mb-3">
                      <Ticket size={32} className="text-red-600" />
                    </div>
                    <p className="text-gray-300 text-sm">
                      Mã OTP đã được gửi đến email
                    </p>
                    <p className="text-white font-semibold mt-1">{lookupEmail}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Nhập mã OTP (6 số)
                    </label>
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                        setOtpCode(value);
                      }}
                      placeholder="000000"
                      maxLength={6}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-center text-2xl font-mono tracking-widest placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setLookupStep('email')}
                      className="flex-1 px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition font-semibold text-white"
                    >
                      Quay lại
                    </button>
                    <button
                      onClick={handleVerifyOTP}
                      className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition font-semibold text-white shadow-lg shadow-red-600/30"
                    >
                      Xác nhận
                    </button>
                  </div>

                  <button
                    onClick={handleSendOTP}
                    className="w-full text-sm text-gray-400 hover:text-red-500 transition"
                  >
                    Gửi lại mã OTP
                  </button>
                </div>
              )}

              {lookupStep === 'success' && (
                <div className="text-center space-y-4 py-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600/20 rounded-full mb-2">
                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white">Xác thực thành công!</h3>
                  
                  <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                    <p className="text-gray-300 text-sm mb-2">
                      Danh sách vé từ <span className="font-semibold text-white">{lookupDateFrom}</span> đến <span className="font-semibold text-white">{lookupDateTo}</span> đã được gửi đến:
                    </p>
                    <p className="text-red-500 font-semibold">{lookupEmail}</p>
                  </div>

                  <p className="text-gray-400 text-sm">
                    Vui lòng kiểm tra hộp thư (kể cả thư mục spam) để xem chi tiết vé đã đặt.
                  </p>

                  <button
                    onClick={closeLookupModal}
                    className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition font-semibold text-white shadow-lg shadow-red-600/30 mt-4"
                  >
                    Đóng
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieBookingHome;
