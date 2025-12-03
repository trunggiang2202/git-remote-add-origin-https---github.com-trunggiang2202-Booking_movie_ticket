'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Combo } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Plus, Minus } from 'lucide-react';

interface ComboSelectionProps {
  combos: Combo[];
  onComboChange: (comboId: string, quantity: number) => void;
}

export function ComboSelection({ combos, onComboChange }: ComboSelectionProps) {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});

  const handleQuantityChange = (comboId: string, delta: number) => {
    const currentQuantity = quantities[comboId] || 0;
    const newQuantity = Math.max(0, currentQuantity + delta);
    
    const newQuantities = { ...quantities, [comboId]: newQuantity };
    if (newQuantity === 0) {
      delete newQuantities[comboId];
    }
    setQuantities(newQuantities);
    onComboChange(comboId, newQuantity);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {combos.map((combo) => {
        const quantity = quantities[combo.id] || 0;
        return (
            <div key={combo.id} className="bg-gray-800 p-4 rounded-lg flex items-center gap-4 border border-gray-700">
                <Image src={combo.imageUrl} alt={combo.name} width={80} height={80} className="rounded-md object-cover"/>
                <div className="flex-1">
                    <h3 className="font-semibold text-white">{combo.name}</h3>
                    <p className="text-xs text-gray-400">{combo.description}</p>
                    <p className="font-bold text-primary mt-1">{combo.price.toLocaleString('vi-VN')}đ</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button 
                        size="icon" 
                        variant="outline" 
                        className="w-8 h-8 bg-gray-700 border-gray-600 hover:bg-gray-600"
                        onClick={() => handleQuantityChange(combo.id, -1)}
                        disabled={quantity === 0}
                    >
                        <Minus size={16} />
                    </Button>
                    <span className="font-bold text-lg w-6 text-center">{quantity}</span>
                    <Button 
                        size="icon" 
                        variant="outline"
                        className="w-8 h-8 bg-gray-700 border-gray-600 hover:bg-gray-600"
                        onClick={() => handleQuantityChange(combo.id, 1)}
                    >
                        <Plus size={16} />
                    </Button>
                </div>
            </div>
        )
      })}
    </div>
  );
}
