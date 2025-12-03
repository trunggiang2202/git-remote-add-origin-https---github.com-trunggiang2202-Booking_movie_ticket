import { getBookingById, getMovieById, getCinemaById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle, Film, Building, Calendar, Clock, Armchair, ShoppingCart, Home } from 'lucide-react';

export default function BookingConfirmationPage({ params }: { params: { bookingId: string } }) {
  const booking = getBookingById(params.bookingId);

  if (!booking) {
    notFound();
  }

  const movie = getMovieById(booking.movieId);
  const cinema = getCinemaById(booking.cinemaId);

  if (!movie || !cinema) {
    notFound();
  }
  
  const combos = booking.combos;

  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <Card className="overflow-hidden">
          <CardHeader className="bg-primary/10 p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <CardTitle className="text-3xl font-headline text-primary">Booking Confirmed!</CardTitle>
            <CardDescription className="text-lg">Your ticket is ready. Enjoy the show!</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="text-center">
                <p className="text-muted-foreground">Booking ID</p>
                <p className="font-mono text-2xl font-bold tracking-widest">{booking.id}</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 p-6 border rounded-lg">
                <Image src={movie.posterUrl} alt={movie.title} width={120} height={180} className="rounded-md self-center sm:self-start" data-ai-hint="movie poster"/>
                <div className="space-y-3 flex-1">
                    <h3 className="text-2xl font-bold font-headline">{movie.title}</h3>
                    <p className="flex items-center gap-2"><Building className="w-4 h-4 text-muted-foreground"/>{cinema.name}, {cinema.city}</p>
                    <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-muted-foreground"/>{new Date(booking.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                    <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-muted-foreground"/>{booking.showtime.time}</p>
                    <p className="flex items-center gap-2"><Armchair className="w-4 h-4 text-muted-foreground"/>Seats: <span className="font-bold">{booking.seats.join(', ')}</span></p>
                </div>
            </div>

            <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Total Amount</h4>
                <p className="text-3xl font-bold text-primary">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(booking.totalPrice)}</p>
            </div>

            <p className="text-center text-muted-foreground text-sm">A confirmation email with your e-ticket has been sent to <span className="font-semibold text-foreground">{booking.userEmail}</span>.</p>
            
            <div className="flex justify-center">
                <Button asChild>
                    <Link href="/">
                        <Home className="mr-2 h-4 w-4"/> Back to Home
                    </Link>
                </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
