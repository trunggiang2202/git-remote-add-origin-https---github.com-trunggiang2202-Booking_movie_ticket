import { movies, getGenres } from '@/lib/data';
import { MovieList } from '@/components/movie-list';

export default function Home() {
  const allMovies = movies;
  const allGenres = getGenres();

  return (
    <div className="container py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary tracking-tight">
          Explore the MovieVerse
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover the latest movies, find showtimes, and book your tickets in just a few clicks.
        </p>
      </section>
      <MovieList movies={allMovies} genres={allGenres} />
    </div>
  );
}
