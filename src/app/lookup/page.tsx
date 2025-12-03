'use client';
import { useFormState } from 'react-dom';
import { lookupBooking } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { getMovieById, getCinemaById } from '@/lib/data';
import Image from 'next/image';
import { Ticket, Film, Building, Calendar, Clock, Armchair, ShoppingCart } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const initialState = {
  booking: null,
  error: null,
};

export default function BookingLookupPage() {
  const [state, formAction] = useFormState(lookupBooking, initialState as any);

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Find Your Booking</CardTitle>
            <CardDescription>Enter your booking ID to retrieve your ticket details.</CardDescription>
          </CardHeader>
          <form action={formAction}>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  name="bookingId"
                  placeholder="e.g., MV12345"
                  required
                />
                <Button type="submit">
                  <Ticket className="mr-2 h-4 w-4" /> Find Ticket
                </Button>
              </div>
              {state?.error && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{state.error}</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </form>
        </Card>

        {state?.booking && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ticket className="text-primary"/> Booking Confirmation
              </CardTitle>
              <CardDescription>Booking ID: <span className="font-mono font-bold text-primary">{state.booking.id}</span></CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {
                    (() => {
                        const movie = getMovieById(state.booking.movieId);
                        const cinema = getCinemaById(state.booking.cinemaId);

                        if(!movie || !cinema) return null;

                        return (
                            <div className="flex flex-col sm:flex-row gap-6">
                                <Image src={movie.posterUrl} alt={movie.title} width={150} height={225} className="rounded-md"/>
                                <div className="space-y-3 flex-1">
                                    <h3 className="text-2xl font-bold">{movie.title}</h3>
                                    <p className="flex items-center gap-2 text-muted-foreground"><Building className="w-4 h-4"/>{cinema.name}, {cinema.city}</p>
                                    <p className="flex items-center gap-2 text-muted-foreground"><Calendar className="w-4 h-4"/>{new Date(state.booking.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    <p className="flex items-center gap-2 text-muted-foreground"><Clock className="w-4 h-4"/>{state.booking.showtime.time}</p>
                                    <p className="flex items-center gap-2 text-muted-foreground"><Armchair className="w-4 h-4"/>Seats: {state.booking.seats.join(', ')}</p>
                                </div>
                            </div>
                        )
                    })()
                }

            </CardContent>
             <CardFooter className="text-sm text-muted-foreground">
                <p>A confirmation email has been sent to {state.booking.userEmail}.</p>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
