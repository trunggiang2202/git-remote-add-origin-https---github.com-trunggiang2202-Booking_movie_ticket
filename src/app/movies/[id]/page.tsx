import { getMovieById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, Clock, Calendar, Ticket } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function MovieDetailPage({ params }: { params: { id: string } }) {
  const movie = getMovieById(params.id);

  if (!movie) {
    notFound();
  }

  return (
    <div>
      <section className="relative h-[60vh] md:h-[70vh] w-full">
        <Image
          src={movie.backdropUrl}
          alt={`Backdrop for ${movie.title}`}
          fill
          className="object-cover"
          priority
          data-ai-hint="movie scene"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
      </section>

      <section className="container -mt-48 md:-mt-64 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3 lg:w-1/4">
            <Image
              src={movie.posterUrl}
              alt={`Poster for ${movie.title}`}
              width={400}
              height={600}
              className="rounded-lg shadow-2xl object-cover"
              data-ai-hint="movie poster"
            />
          </div>
          <div className="w-full md:w-2/3 lg:w-3/4 pt-8 md:pt-16">
            <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight">{movie.title}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="font-bold text-lg">{movie.rating} / 10</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <span className="text-lg">{movie.duration} min</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <span className="text-lg">{movie.status === 'now-playing' ? 'Now Playing' : 'Coming Soon'}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {movie.genre.map((g) => (
                <Badge key={g} variant="outline">{g}</Badge>
              ))}
            </div>

            <p className="mt-8 text-lg text-foreground/80 max-w-3xl">
              {movie.description}
            </p>

            <div className="mt-8 flex gap-4">
              {movie.status === 'now-playing' && (
                <Button size="lg" asChild>
                  <Link href={`/book/${movie.id}`}>
                    <Ticket className="mr-2" /> Book Tickets
                  </Link>
                </Button>
              )}
               <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" variant="outline">
                    Watch Trailer
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0">
                   <div className="aspect-video">
                    <iframe
                        className="w-full h-full"
                        src={movie.trailerUrl}
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                   </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        {/* Placeholder for more content like cast, reviews, etc. */}
      </section>
    </div>
  );
}
