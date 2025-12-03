'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Movie } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search } from 'lucide-react';

interface MovieFiltersProps {
  movies: Movie[];
  genres: string[];
  onFilterChange: (filteredMovies: Movie[]) => void;
}

export function MovieFilters({ movies, genres, onFilterChange }: MovieFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [status, setStatus] = useState<'now-playing' | 'coming-soon' | 'all'>('all');
  const [genre, setGenre] = useState('all');

  useEffect(() => {
    const filtered = movies.filter((movie) => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = status === 'all' || movie.status === status;
      const matchesGenre = genre === 'all' || movie.genre.includes(genre);
      return matchesSearch && matchesStatus && matchesGenre;
    });
    onFilterChange(filtered);
  }, [searchTerm, status, genre, movies, onFilterChange]);

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <div className="relative flex-grow">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search by movie name..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-4">
        <Select value={genre} onValueChange={setGenre}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Filter by genre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Genres</SelectItem>
            {genres.map((g) => (
              <SelectItem key={g} value={g}>{g}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Tabs value={status} onValueChange={(value) => setStatus(value as any)} className="w-full md:w-auto">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="now-playing">Now Playing</TabsTrigger>
            <TabsTrigger value="coming-soon">Coming Soon</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
