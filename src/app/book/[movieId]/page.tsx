'use client';
import { useState, useMemo, useEffect } from 'react';
import { useRouter, notFound } from 'next/navigation';
import { getMovieById, cinemas, cities, showtimes as allShowtimes, combos as allCombos, Movie } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { SeatSelection } from '@/components/booking/seat-selection';
import { Armchair, Calendar as CalendarIcon, MapPin, Building, Clock, Minus, Plus, Ticket } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createBooking } from '@/lib/actions';
import Image from 'next/image';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

type Step = 'showtime' | 'seats' | 'combos' | 'payment' | 'confirmation';
type ComboSelection = { comboId: string; quantity: number };

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
});

export default function BookingPage({ params }: { params: { movieId: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const movie = getMovieById(params.movieId);

  const [step, setStep] = useState<Step>('showtime');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [city, setCity] = useState<string | undefined>();
  const [cinemaId, setCinemaId] = useState<string | undefined>();
  const [showtimeId, setShowtimeId] = useState<string | undefined>();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [seatPrice, setSeatPrice] = useState(0);
  const [selectedCombos, setSelectedCombos] = useState<ComboSelection[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "" },
  });

  const availableCinemas = useMemo(() => cinemas.filter((c) => c.city === city), [city]);
  const availableShowtimes = useMemo(() => allShowtimes.filter((s) => s.movieId === movie?.id && s.cinemaId === cinemaId), [movie, cinemaId]);

  useEffect(() => {
    setCinemaId(undefined);
  }, [city]);

  useEffect(() => {
    setShowtimeId(undefined);
  }, [cinemaId, date]);

  if (!movie) {
    notFound();
  }

  const comboPrice = selectedCombos.reduce((total, selCombo) => {
    const comboData = allCombos.find(c => c.id === selCombo.comboId);
    return total + (comboData?.price || 0) * selCombo.quantity;
  }, 0);
  const totalPrice = seatPrice + comboPrice;

  const handleNextStep = () => {
    if (step === 'showtime') {
      if (!date || !city || !cinemaId || !showtimeId) {
        toast({ variant: 'destructive', title: 'Please complete all selections' });
        return;
      }
      setStep('seats');
    } else if (step === 'seats') {
      if (selectedSeats.length === 0) {
        toast({ variant: 'destructive', title: 'Please select at least one seat' });
        return;
      }
      setStep('combos');
    } else if (step === 'combos') {
      setStep('payment');
    }
  };

  const handlePrevStep = () => {
    if (step === 'seats') setStep('showtime');
    if (step === 'combos') setStep('seats');
    if (step === 'payment') setStep('combos');
  };
  
  const handleComboChange = (comboId: string, change: 1 | -1) => {
    setSelectedCombos(prev => {
        const existing = prev.find(c => c.comboId === comboId);
        if (existing) {
            const newQuantity = existing.quantity + change;
            if (newQuantity <= 0) {
                return prev.filter(c => c.comboId !== comboId);
            }
            return prev.map(c => c.comboId === comboId ? {...c, quantity: newQuantity} : c);
        } else if (change === 1) {
            return [...prev, { comboId, quantity: 1}];
        }
        return prev;
    });
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    const result = await createBooking({
        movieId: movie.id,
        cinemaId: cinemaId!,
        showtimeId: showtimeId!,
        date: date!.toISOString(),
        seats: selectedSeats,
        combos: selectedCombos,
        totalPrice: totalPrice,
        userName: values.name,
        userEmail: values.email,
    });
    setIsLoading(false);

    if (result.error) {
        toast({ variant: 'destructive', title: 'Booking Failed', description: result.error });
    } else if (result.bookingId) {
        toast({ title: 'Booking Successful!', description: `Your booking ID is ${result.bookingId}` });
        router.push(`/booking/confirmation/${result.bookingId}`);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'showtime':
        return (
          <Card>
            <CardHeader><CardTitle>Select Showtime</CardTitle></CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2"><MapPin className="w-5 h-5 text-primary"/>Select City</h3>
                <Select value={city} onValueChange={setCity}><SelectTrigger><SelectValue placeholder="Choose a city"/></SelectTrigger><SelectContent>{cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
                {city && (<>
                  <h3 className="font-semibold flex items-center gap-2"><Building className="w-5 h-5 text-primary"/>Select Cinema</h3>
                  <Select value={cinemaId} onValueChange={setCinemaId} disabled={!city}><SelectTrigger><SelectValue placeholder="Choose a cinema"/></SelectTrigger><SelectContent>{availableCinemas.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select>
                </>)}
              </div>
              <div className="flex flex-col items-center">
                 <h3 className="font-semibold mb-4 flex items-center gap-2"><CalendarIcon className="w-5 h-5 text-primary"/>Select Date</h3>
                 <Calendar mode="single" selected={date} onSelect={setDate} disabled={(d) => d < new Date(new Date().setHours(0,0,0,0))} />
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2"><Clock className="w-5 h-5 text-primary"/>Select Time</h3>
                {cinemaId ? <RadioGroup value={showtimeId} onValueChange={setShowtimeId} className="grid grid-cols-2 gap-2">{availableShowtimes.map(st => <div key={st.id}><RadioGroupItem value={st.id} id={st.id} className="peer sr-only"/><Label htmlFor={st.id} className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">{st.time}</Label></div>)}</RadioGroup> : <p className="text-sm text-muted-foreground">Select a cinema to see times.</p>}
              </div>
            </CardContent>
          </Card>
        );
      case 'seats':
        return <SeatSelection onSeatsChange={(seats, price) => { setSelectedSeats(seats); setSeatPrice(price); }} />;
      case 'combos':
        return (
          <Card>
            <CardHeader><CardTitle>Add Combos</CardTitle></CardHeader>
            <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {allCombos.map(combo => {
                    const selected = selectedCombos.find(sc => sc.comboId === combo.id);
                    return (<Card key={combo.id}>
                        <CardContent className="p-4 flex flex-col items-center text-center">
                            <Image src={combo.imageUrl} alt={combo.name} width={100} height={100} className="rounded-full mb-4" data-ai-hint="food combo"/>
                            <h4 className="font-semibold">{combo.name}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{combo.description}</p>
                            <p className="font-bold text-primary mb-4">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(combo.price)}</p>
                            <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" onClick={() => handleComboChange(combo.id, -1)} disabled={!selected}><Minus className="w-4 h-4"/></Button>
                                <span className="w-8 text-center font-bold">{selected?.quantity || 0}</span>
                                <Button size="icon" variant="outline" onClick={() => handleComboChange(combo.id, 1)}><Plus className="w-4 h-4"/></Button>
                            </div>
                        </CardContent>
                    </Card>)
                })}
            </CardContent>
          </Card>
        );
      case 'payment':
        return (
          <Card>
            <CardHeader><CardTitle>Payment Information</CardTitle><CardDescription>Enter your details to complete the booking.</CardDescription></CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                  <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl><FormMessage /></FormItem>)}/>
                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>{isLoading ? "Processing..." : `Pay ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice)}`}</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        );
      default: return null;
    }
  };

  const selectedShowtime = allShowtimes.find(st => st.id === showtimeId);
  const selectedCinema = cinemas.find(c => c.id === cinemaId);

  return (
    <div className="container py-12">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">{renderStep()}</div>
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
                <CardTitle>Your Booking</CardTitle>
                <CardDescription>{movie.title}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {city && selectedCinema && <p className="flex justify-between items-center"><span className="text-muted-foreground flex items-center gap-2"><Building className="w-4 h-4"/>Cinema</span> <span>{selectedCinema.name}, {city}</span></p>}
              {date && <p className="flex justify-between items-center"><span className="text-muted-foreground flex items-center gap-2"><CalendarIcon className="w-4 h-4"/>Date</span> <span>{date.toLocaleDateString()}</span></p>}
              {selectedShowtime && <p className="flex justify-between items-center"><span className="text-muted-foreground flex items-center gap-2"><Clock className="w-4 h-4"/>Time</span> <span>{selectedShowtime.time}</span></p>}
              {(step === 'seats' || step === 'combos' || step === 'payment') && selectedSeats.length > 0 && <>
                <Separator/>
                <p className="flex justify-between items-center"><span className="text-muted-foreground flex items-center gap-2"><Armchair className="w-4 h-4"/>Seats ({selectedSeats.length})</span> <span className="font-mono">{selectedSeats.join(', ')}</span></p>
                <p className="flex justify-between items-center"><span className="text-muted-foreground">Seat Price</span> <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(seatPrice)}</span></p>
              </>}
               {(step === 'combos' || step === 'payment') && selectedCombos.length > 0 && <>
                <Separator/>
                {selectedCombos.map(sc => {
                    const combo = allCombos.find(c => c.id === sc.comboId);
                    return <p key={sc.comboId} className="flex justify-between items-center"><span className="text-muted-foreground">{combo?.name} x{sc.quantity}</span> <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format((combo?.price || 0) * sc.quantity)}</span></p>
                })}
              </>}
              <Separator />
              <p className="flex justify-between items-center text-lg font-bold"><span className="text-foreground">Total</span> <span className="text-primary">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice)}</span></p>
            </CardContent>
            <CardFooter className="flex gap-2">
              {step !== 'showtime' && <Button variant="outline" onClick={handlePrevStep} className="w-full">Back</Button>}
              {step !== 'payment' && <Button onClick={handleNextStep} className="w-full">Next</Button>}
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
