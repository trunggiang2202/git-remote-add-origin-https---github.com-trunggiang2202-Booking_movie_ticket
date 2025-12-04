'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getMovieById, getCinemaById, getShowtimeById, combos as allCombos } from '@/lib/data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Film, Calendar, Clock, Building, Armchair, Ticket, Plus, Minus, User, Mail, Phone, CreditCard, Wallet, Landmark, Info, CheckCircle, Loader } from 'lucide-react';
import { ComboSelection } from '@/components/booking/combo-selection';
import OrderSummary from '@/components/booking/order-summary';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription } from '@/components/ui/alert-dialog';
import { Progress } from '@/components/ui/progress';

function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();

  const movieId = searchParams.get('movieId');
  const cinemaId = searchParams.get('cinemaId');
  const showtimeId = searchParams.get('showtimeId');
  const seats = searchParams.get('seats')?.split(',') || [];
  const price = searchParams.get('price');

  const [loading, setLoading] = useState(true);
  const [selectedCombos, setSelectedCombos] = useState<{ [key: string]: number }>({});
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [isBookingSuccessful, setIsBookingSuccessful] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [progress, setProgress] = useState(100);
  
  const movie = movieId ? getMovieById(movieId) : null;
  const cinema = cinemaId ? getCinemaById(cinemaId) : null;
  const showtime = showtimeId ? getShowtimeById(showtimeId) : null;
  const seatPrice = price ? parseInt(price) : 0;

   useEffect(() => {
    // Simulate fetching data
    setTimeout(() => setLoading(false), 500);
  }, []);

   useEffect(() => {
    let countdownTimer: NodeJS.Timeout;
    let progressInterval: NodeJS.Timeout;

    if (isBookingSuccessful) {
        countdownTimer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(countdownTimer);
                    router.push('/');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        progressInterval = setInterval(() => {
           setProgress(prev => Math.max(prev - (100 / 5 / 10), 0));
        }, 100);

         setTimeout(() => {
            clearInterval(progressInterval);
        }, 5000);
    }
    return () => {
        clearInterval(countdownTimer);
        clearInterval(progressInterval);
    };
  }, [isBookingSuccessful, router]);

  const handleComboChange = (comboId: string, quantity: number) => {
    setSelectedCombos(prev => {
      const newCombos = { ...prev };
      if (quantity === 0) {
        delete newCombos[comboId];
      } else {
        newCombos[comboId] = quantity;
      }
      return newCombos;
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({ ...prev, [name]: value }));
  };

  const comboPrice = Object.entries(selectedCombos).reduce((total, [comboId, quantity]) => {
    const combo = allCombos.find(c => c.id === comboId);
    return total + (combo ? combo.price * quantity : 0);
  }, 0);

  const totalPrice = seatPrice + comboPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
        toast({
            variant: 'destructive',
            title: 'Thông tin chưa đầy đủ',
            description: 'Vui lòng điền tất cả thông tin khách hàng.',
        });
        return;
    }
    
    setIsBookingSuccessful(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background text-foreground">
        <Loader className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!movie || !cinema || !showtime) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background text-foreground">
        <div className="text-center">
            <h1 className="text-2xl font-bold text-destructive">Lỗi Tải Thông Tin</h1>
            <p className="text-muted-foreground mt-2">Không thể tải thông tin vé. Dữ liệu có thể đã bị xóa.</p>
            <Button onClick={() => router.push('/')} className="mt-4">Quay Về Trang Chủ</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-foreground flex items-center justify-center gap-3">
          <Ticket className="text-primary" /> Thanh Toán
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side: Form and Combos */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer Info */}
            <div className="bg-card p-6 rounded-lg border">
                <h2 className="text-xl font-semibold mb-4 flex items-center"><User className="mr-3 text-primary"/>Thông Tin Khách Hàng</h2>
                <form className="space-y-4 mb-6">
                    <div>
                        <Label htmlFor="name" className="text-muted-foreground">Họ và tên</Label>
                        <div className="relative mt-1">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18}/>
                            <Input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Nguyễn Văn A"
                                value={customerInfo.name}
                                onChange={handleInputChange}
                                className="pl-10 bg-background focus:ring-primary"
                                disabled={isBookingSuccessful}
                            />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="email" className="text-muted-foreground">Email</Label>
                         <div className="relative mt-1">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18}/>
                            <Input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="example@email.com"
                                value={customerInfo.email}
                                onChange={handleInputChange}
                                className="pl-10 bg-background focus:ring-primary"
                                disabled={isBookingSuccessful}
                            />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="phone" className="text-muted-foreground">Số điện thoại</Label>
                        <div className="relative mt-1">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18}/>
                            <Input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="09xxxxxxxx"
                                value={customerInfo.phone}
                                onChange={handleInputChange}
                                className="pl-10 bg-background focus:ring-primary"
                                disabled={isBookingSuccessful}
                            />
                        </div>
                    </div>
                </form>

                <Alert className="bg-muted/50 border">
                    <Info className="h-4 w-4 text-primary" />
                    <AlertTitle className="text-primary/90">Lưu ý</AlertTitle>
                    <AlertDescription className="text-muted-foreground">
                        Quý khách vui lòng nhập đúng thông tin, vé sẽ được gửi qua email nếu thanh toán thành công. Nếu có sự cố xảy ra chúng tôi sẽ liên hệ cho bạn qua số điện thoại.
                    </AlertDescription>
                </Alert>
            </div>

            {/* Combo Selection */}
            <div className="bg-card p-6 rounded-lg border">
              <h2 className="text-xl font-semibold mb-4">Chọn Combo</h2>
              <ComboSelection combos={allCombos} onComboChange={handleComboChange} />
            </div>

            {/* Payment Method */}
            <div className="bg-card p-6 rounded-lg border">
                <h2 className="text-xl font-semibold mb-4 flex items-center"><CreditCard className="mr-3 text-primary"/>Phương Thức Thanh Toán</h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3" disabled={isBookingSuccessful}>
                    <Label
                        htmlFor="credit-card"
                        className={cn(
                        "flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-colors",
                        paymentMethod === 'credit-card' ? 'bg-accent border-primary' : 'bg-background hover:bg-accent/50'
                        )}
                    >
                        <RadioGroupItem value="credit-card" id="credit-card" />
                        <CreditCard className="w-6 h-6"/>
                        <span className="font-medium">Thẻ tín dụng/ghi nợ</span>
                    </Label>
                    <Label
                        htmlFor="e-wallet"
                        className={cn(
                        "flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-colors",
                        paymentMethod === 'e-wallet' ? 'bg-accent border-primary' : 'bg-background hover:bg-accent/50'
                        )}
                    >
                        <RadioGroupItem value="e-wallet" id="e-wallet" />
                        <Wallet className="w-6 h-6"/>
                        <span className="font-medium">Ví điện tử</span>
                    </Label>
                     <Label
                        htmlFor="bank-transfer"
                        className={cn(
                        "flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-colors",
                        paymentMethod === 'bank-transfer' ? 'bg-accent border-primary' : 'bg-background hover:bg-accent/50'
                        )}
                    >
                        <RadioGroupItem value="bank-transfer" id="bank-transfer" />
                        <Landmark className="w-6 h-6"/>
                        <span className="font-medium">Chuyển khoản ngân hàng</span>
                    </Label>
                </RadioGroup>
            </div>
          </div>

          {/* Right Side: Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <OrderSummary
                movie={movie}
                cinema={cinema}
                showtime={showtime}
                seats={seats}
                seatPrice={seatPrice}
                selectedCombos={selectedCombos}
                comboPrice={comboPrice}
                totalPrice={totalPrice}
              />
               <Button onClick={handleSubmit} className="w-full mt-6 text-lg py-6" size="lg" disabled={isBookingSuccessful}>
                    Thanh Toán
                    <Ticket className="ml-2"/>
                </Button>
            </div>
          </div>
        </div>
      </div>

       <AlertDialog open={isBookingSuccessful}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <AlertDialogTitle className="text-center text-2xl">Đặt vé thành công!</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Quý khách đã đặt vé thành công, thông tin vé sẽ được gửi qua email của bạn vừa nhập.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex flex-col items-center justify-center space-y-4">
             <p className="text-sm text-muted-foreground">Tự động chuyển về trang chủ sau {countdown}s</p>
             <Progress value={progress} className="w-[60%]" />
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default function CheckoutPageWrapper() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-background text-foreground">Đang tải...</div>}>
      <CheckoutPage />
    </Suspense>
  );
}
