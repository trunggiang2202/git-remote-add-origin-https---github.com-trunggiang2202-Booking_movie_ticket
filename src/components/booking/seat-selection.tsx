'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Armchair } from 'lucide-react';

const SEAT_PRICE = 120000;

interface SeatSelectionProps {
  onSeatsChange: (seats: string[], totalPrice?: number) => void;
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
    onSeatsChange(Array.from(newSelectedSeats).sort(), newSelectedSeats.size * SEAT_PRICE);
  };

  const isSeatInPair = (col: number) => col >= 5 && col <= 8;
  const isVipRow = (row: string) => row >= 'D' && row <= 'F';


  return (
    <div className="w-full">
        <div className="w-full bg-muted-foreground/20 text-center py-2 mb-8 rounded">
          SCREEN
        </div>
        <div className="flex flex-col gap-2.5 items-center">
          {rows.map((row) => (
            <div key={row} className="flex gap-1.5 md:gap-2.5 justify-center items-center">
               <div className="w-6 text-center font-bold text-gray-400">{row}</div>
              {cols.map((col) => {
                const seatId = `${row}${col}`;
                const isBooked = bookedSeats.has(seatId);
                const isSelected = selectedSeats.has(seatId);
                const isVip = isVipRow(row);
                
                return (
                  <button
                    key={seatId}
                    aria-label={`Seat ${seatId}`}
                    onClick={() => handleSeatClick(seatId)}
                    disabled={isBooked}
                    className={cn(
                      "w-7 h-7 md:w-8 md:h-8 rounded-md transition-colors flex-shrink-0",
                      "border-2",
                      isBooked
                        ? "bg-destructive text-destructive-foreground cursor-not-allowed"
                        : isSelected
                        ? "bg-primary border-primary-foreground"
                        : isVip ? "border-yellow-500 hover:bg-yellow-500/20" : "border-gray-600 hover:bg-gray-700/50",
                      isSeatInPair(col) && "mr-3"
                    )}
                  >
                  </button>
                );
              })}
              <div className="w-6 text-center font-bold text-gray-400">{row}</div>
            </div>
          ))}
        </div>
        <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mt-8 text-sm">
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border-2 border-gray-600"></div>Standard</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border-2 border-yellow-500"></div>VIP</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-primary"></div>Selected</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-destructive relative"><X className="w-3 h-3 absolute inset-0 m-auto"/></div>Booked</div>
        </div>
    </div>
  );
}

    