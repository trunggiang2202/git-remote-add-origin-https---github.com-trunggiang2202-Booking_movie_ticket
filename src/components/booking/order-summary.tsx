'use client';
import React from 'react';
import Image from 'next/image';
import { Movie, Cinema, Showtime, Combo, combos as allCombos } from '@/lib/data';
import { Film, Calendar, Clock, Building, Armchair, Ticket } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface OrderSummaryProps {
  movie: Movie;
  cinema: Cinema;
  showtime: Showtime;
  seats: string[];
  seatPrice: number;
  selectedCombos: { [key: string]: number };
  comboPrice: number;
  totalPrice: number;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  movie,
  cinema,
  showtime,
  seats,
  seatPrice,
  selectedCombos,
  comboPrice,
  totalPrice,
}) => {
  const getShowtimeDate = () => {
    const date = new Date();
    if (showtime.dayOffset) {
      date.setDate(date.getDate() + showtime.dayOffset);
    }
    return date.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  return (
    <div className="bg-card p-6 rounded-lg border border-gray-800 shadow-2xl">
      <div className="flex gap-4 mb-4">
        <Image src={movie.posterUrl} alt={movie.title} width={100} height={150} className="rounded-md" />
        <div>
          <h2 className="text-xl font-bold">{movie.title}</h2>
          <p className="text-sm text-gray-400">{movie.genre.join(', ')}</p>
          <span className="text-xs bg-red-600/80 px-2 py-0.5 rounded-full font-medium mt-2 inline-block">{movie.ageRating}</span>
        </div>
      </div>
      <Separator className="bg-gray-700 my-4" />
      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-gray-400 flex items-center"><Building size={16} className="mr-2"/>Rạp</span>
          <span className="font-semibold">{cinema.name}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400 flex items-center"><Calendar size={16} className="mr-2"/>Ngày chiếu</span>
          <span className="font-semibold">{getShowtimeDate()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400 flex items-center"><Clock size={16} className="mr-2"/>Suất chiếu</span>
          <span className="font-semibold">{showtime.time}</span>
        </div>
        <div className="flex justify-between items-start">
          <span className="text-gray-400 flex items-center pt-1"><Armchair size={16} className="mr-2"/>Ghế</span>
          <div className="font-semibold text-right">
            <div className="flex flex-wrap justify-end gap-1.5 max-w-[180px]">
                {seats.map(seat => (
                    <span key={seat} className="bg-gray-700 px-2 py-0.5 rounded text-xs">{seat}</span>
                ))}
            </div>
          </div>
        </div>
      </div>
      <Separator className="bg-gray-700 my-4" />
      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Giá vé ({seats.length} vé)</span>
          <span className="font-semibold">{seatPrice.toLocaleString('vi-VN')}đ</span>
        </div>
        {Object.keys(selectedCombos).length > 0 && (
          <>
            <div className="flex justify-between items-center">
                <span className="text-gray-400">Giá combo</span>
                <span className="font-semibold">{comboPrice.toLocaleString('vi-VN')}đ</span>
            </div>
            <div className="pl-4 border-l-2 border-gray-700 space-y-1">
                {Object.entries(selectedCombos).map(([comboId, quantity]) => {
                    const combo = allCombos.find(c => c.id === comboId);
                    if (!combo) return null;
                    return (
                        <div key={comboId} className="flex justify-between items-center text-xs">
                            <span className="text-gray-400">{combo.name} x{quantity}</span>
                            <span className="font-semibold">{(combo.price * quantity).toLocaleString('vi-VN')}đ</span>
                        </div>
                    )
                })}
            </div>
          </>
        )}
      </div>
      <Separator className="bg-gray-700 my-4" />
      <div className="flex justify-between items-center text-lg">
        <span className="font-bold">Tổng cộng</span>
        <span className="font-bold text-primary">{totalPrice.toLocaleString('vi-VN')}đ</span>
      </div>
    </div>
  );
};

export default OrderSummary;
