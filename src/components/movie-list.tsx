'use client';

import { useState } from 'react';
import type { Movie } from '@/lib/data';
import { MovieFilters } from './movie-filters';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface MovieListProps {
  movies: Movie[];
  genres: string[];
}

export function MovieList({ movies, genres }: MovieListProps) {
  const [filteredMovies, setFilteredMovies] = useState(movies);

  return (
    <div>
      <MovieFilters movies={movies} genres={genres} onFilterChange={setFilteredMovies} />
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredMovies.map((movie) => (
            <Link href={`/movies/${movie.id}`} key={movie.id} className="group">
              <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1">
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={movie.posterUrl}
                      alt={`Poster for ${movie.title}`}
                      width={400}
                      height={600}
                      className="object-cover w-full h-auto"
                      data-ai-hint="movie poster"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    {movie.status === 'now-playing' ? (
                       <Badge variant="default" className="absolute top-2 right-2 bg-primary">Now Playing</Badge>
                    ) : (
                       <Badge variant="secondary" className="absolute top-2 right-2">Coming Soon</Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg truncate group-hover:text-primary">{movie.title}</h3>
                    <p className="text-sm text-muted-foreground">{movie.genre.join(', ')}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold">No Movies Found</h2>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}
