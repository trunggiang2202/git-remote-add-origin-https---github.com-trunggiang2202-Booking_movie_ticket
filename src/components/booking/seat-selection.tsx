'use client';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Armchair, X } from 'lucide-react';

const SEAT_PRICE = 75000;
const VIP_SEAT_PRICE = 110000;

interface SeatSelectionProps {
  onSeatsChange: (seats: string[], totalPrice?: number) => void;
}

// Generating a mock layout
const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const cols = Array.from({ length: 14 }, (_, i) => i + 1);

// Mocking some already booked seats
const bookedSeats = new Set(['C5', 'C6', 'F1', 'F2', 'F3', 'D8', 'D9']);

export function SeatSelection({ onSeatsChange }: SeatSelectionProps) {
  const [selectedSeats, setSelectedSeats] = useState<Set<string>>(new Set());

  const isVipRow = (row: string) => row >= 'D' && row <= 'F';

  const handleSeatClick = (seatId: string) => {
    if (bookedSeats.has(seatId)) return;

    const newSelectedSeats = new Set(selectedSeats);
    if (newSelectedSeats.has(seatId)) {
      newSelectedSeats.delete(seatId);
    } else {
      newSelectedSeats.add(seatId);
    }
    setSelectedSeats(newSelectedSeats);

    const total = Array.from(newSelectedSeats).reduce((acc, seat) => {
        const row = seat.charAt(0);
        return acc + (isVipRow(row) ? VIP_SEAT_PRICE : SEAT_PRICE);
    }, 0);

    onSeatsChange(Array.from(newSelectedSeats).sort(), total);
  };

  const getSeatStatus = (seatId: string) => {
      if (bookedSeats.has(seatId)) return 'booked';
      if (selectedSeats.has(seatId)) return 'selected';
      if (isVipRow(seatId.charAt(0))) return 'vip';
      return 'available';
  }

  const isAisle = (col: number) => col === 3 || col === 11;


  return (
    <div className="w-full flex flex-col items-center gap-8 p-4 bg-muted/30 rounded-lg">
        <div className="w-full max-w-2xl h-8 bg-foreground/80 rounded-t-full shadow-[0_0_30px_10px_rgba(0,0,0,0.1)]">
            <div className="w-full text-center py-1 text-sm font-bold text-background tracking-widest">
            SCREEN
            </div>
        </div>
        <div className="flex flex-col gap-3">
          {rows.map((row) => (
            <div key={row} className="flex gap-2 justify-center items-center">
               <div className="w-6 text-center font-bold text-muted-foreground text-sm">{row}</div>
              {cols.map((col) => {
                const seatId = `${row}${col}`;
                const status = getSeatStatus(seatId);
                
                return (
                  <div
                    key={seatId}
                    className={cn(
                        "relative",
                        isAisle(col) && "mr-4"
                    )}>
                     <button
                        aria-label={`Seat ${seatId}`}
                        onClick={() => handleSeatClick(seatId)}
                        disabled={status === 'booked'}
                        className="transition-transform duration-200 hover:scale-110 disabled:hover:scale-100"
                    >
                        <Armchair
                        className={cn(
                            "w-6 h-6 md:w-7 md:h-7",
                            status === 'available' && "text-muted-foreground/50 hover:text-muted-foreground/80",
                            status === 'vip' && "text-yellow-500 hover:text-yellow-400",
                            status === 'selected' && "text-primary",
                            status === 'booked' && "text-muted-foreground/30 cursor-not-allowed",
                        )}
                        />
                         {status === 'booked' && (
                            <X className="w-4 h-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-destructive/80" />
                        )}
                    </button>
                   
                  </div>
                );
              })}
              <div className="w-6 text-center font-bold text-muted-foreground text-sm">{row}</div>
            </div>
          ))}
        </div>
        <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><Armchair className="w-4 h-4 text-muted-foreground/50"/> Standard</div>
            <div className="flex items-center gap-2"><Armchair className="w-4 h-4 text-yellow-500"/> VIP</div>
            <div className="flex items-center gap-2"><Armchair className="w-4 h-4 text-primary"/> Selected</div>
            <div className="flex items-center gap-2 relative">
                <Armchair className="w-4 h-4 text-muted-foreground/30"/>
                <X className="w-3 h-3 absolute inset-0 m-auto text-destructive/80"/> 
                Booked
            </div>
        </div>
    </div>
  );
}
