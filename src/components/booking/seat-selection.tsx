'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Armchair } from 'lucide-react';

const SEAT_PRICE = 120000;

interface SeatSelectionProps {
  onSeatsChange: (seats: string[], totalPrice: number) => void;
}

// Generating a mock layout
const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const cols = Array.from({ length: 12 }, (_, i) => i + 1);

// Mocking some already booked seats
const bookedSeats = new Set(['C5', 'C6', 'F1', 'F2', 'F3']);

export function SeatSelection({ onSeatsChange }: SeatSelectionProps) {
  const [selectedSeats, setSelectedSeats] = useState<Set<string>>(new Set());

  const handleSeatClick = (seatId: string) => {
    if (bookedSeats.has(seatId)) return;

    const newSelectedSeats = new Set(selectedSeats);
    if (newSelectedSeats.has(seatId)) {
      newSelectedSeats.delete(seatId);
    } else {
      newSelectedSeats.add(seatId);
    }
    setSelectedSeats(newSelectedSeats);
    onSeatsChange(Array.from(newSelectedSeats), newSelectedSeats.size * SEAT_PRICE);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Your Seats</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <div className="w-full bg-muted-foreground/20 text-center py-2 mb-8 rounded">
          SCREEN
        </div>
        <div className="flex flex-col gap-2">
          {rows.map((row) => (
            <div key={row} className="flex gap-2 justify-center">
              {cols.map((col) => {
                const seatId = `${row}${col}`;
                const isBooked = bookedSeats.has(seatId);
                const isSelected = selectedSeats.has(seatId);
                return (
                  <Button
                    key={seatId}
                    variant={isSelected ? 'default' : 'outline'}
                    size="icon"
                    className={cn(
                      "w-8 h-8 md:w-10 md:h-10",
                      isBooked && 'bg-destructive text-destructive-foreground cursor-not-allowed hover:bg-destructive',
                      isSelected && 'bg-primary hover:bg-primary/90'
                    )}
                    onClick={() => handleSeatClick(seatId)}
                    disabled={isBooked}
                    aria-label={`Seat ${seatId}`}
                  >
                    {col}
                  </Button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-6 mt-8 text-sm">
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border"></div>Available</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-primary"></div>Selected</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-destructive"></div>Booked</div>
        </div>
      </CardContent>
    </Card>
  );
}
