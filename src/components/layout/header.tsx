'use client';
import React, { useState, useEffect } from 'react';
import { Search, Film, X, Ticket, Mail, KeyRound } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from '@/lib/utils';
import { Calendar } from 'lucide-react';


const Header = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
    const [searchExpanded, setSearchExpanded] = useState(false);
    const [ticketLookupOpen, setTicketLookupOpen] = useState(false);
    const [lookupStep, setLookupStep] = useState('email');
    const [lookupEmail, setLookupEmail] = useState('');
    const [otpCode, setOtpCode] = useState('');

    const [startDate, setStartDate] = React.useState<Date | undefined>();
    const [endDate, setEndDate] = React.useState<Date | undefined>();

    useEffect(() => {
        // Update search term when query param changes
        setSearchTerm(searchParams.get('q') || '');
    }, [searchParams]);

    useEffect(() => {
        if (pathname !== '/') {
            return;
        }
        const params = new URLSearchParams(searchParams);
        if (searchTerm) {
            params.set('q', searchTerm);
        } else {
            params.delete('q');
        }
        
        // Using replace to avoid adding to history on every keystroke
        router.replace(`${pathname}?${params.toString()}`);
    }, [searchTerm, pathname, router, searchParams]);
    
    const handleSendOTP = () => {
        if (!lookupEmail || !startDate || !endDate) {
          alert('Vui lòng điền đầy đủ thông tin');
          return;
        }
        setLookupStep('otp');
      };
    
      const handleVerifyOTP = () => {
        if (!otpCode || otpCode.length !== 6) {
          alert('Vui lòng nhập mã OTP 6 số');
          return;
        }
        // In a real app, you would verify the OTP here.
        setLookupStep('success');
      };
    
      const closeLookupModal = () => {
        setTicketLookupOpen(false);
        setTimeout(() => {
          setLookupStep('email');
          setLookupEmail('');
          setStartDate(undefined);
          setEndDate(undefined);
          setOtpCode('');
        }, 300);
      };

    return (
        <>
            <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-20 border-b">
                <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                    <div className="bg-primary p-2 rounded-lg">
                        <Film className="text-primary-foreground" size={24} />
                    </div>
                    <h1 className="text-2xl font-bold text-foreground">
                        Cinema<span className="text-primary">Booking</span>
                    </h1>
                    </Link>
                    
                    <div className="flex items-center gap-3">
                    <div className="relative">
                        <div 
                        className={`flex items-center transition-all duration-300 ${
                            searchExpanded ? 'w-64' : 'w-10'
                        }`}
                        >
                        {searchExpanded && (
                            <input
                            type="text"
                            placeholder="Tìm kiếm phim..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onBlur={() => {
                                // Don't collapse if there is a search term
                                if (!searchTerm) setSearchExpanded(false);
                            }}
                            autoFocus
                            className="w-full pl-3 pr-10 py-2 bg-background border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                        )}
                        <button
                            onClick={() => setSearchExpanded(!searchExpanded)}
                            className={`${searchExpanded ? 'absolute right-2' : ''} p-2 bg-background hover:bg-accent rounded-lg transition border`}
                        >
                            <Search size={18} className="text-muted-foreground" />
                        </button>
                        </div>
                    </div>

                    <button
                        onClick={() => setTicketLookupOpen(true)}
                        className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition font-medium text-sm"
                    >
                        Tra cứu vé
                    </button>
                    </div>
                </div>
                </div>
            </header>

            {ticketLookupOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="bg-card rounded-2xl border w-full max-w-md overflow-hidden">
                    <div className="bg-primary/90 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Ticket size={24} className="text-primary-foreground" />
                        <h2 className="text-xl font-bold text-primary-foreground">Tra cứu vé</h2>
                    </div>
                    <button
                        onClick={closeLookupModal}
                        className="p-1 hover:bg-white/20 rounded-lg transition"
                    >
                        <X size={20} className="text-primary-foreground" />
                    </button>
                    </div>

                    <div className="p-6">
                    {lookupStep === 'email' && (
                        <div className="space-y-4">
                        <div>
                            <Label htmlFor="lookup-email" className="text-sm font-medium text-foreground mb-1.5 block">
                                Email đặt vé
                            </Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18}/>
                                <Input
                                    id="lookup-email"
                                    type="email"
                                    value={lookupEmail}
                                    onChange={(e) => setLookupEmail(e.target.value)}
                                    placeholder="example@email.com"
                                    className="pl-10"
                                />
                            </div>
                        </div>

                        <div>
                           <Label className="text-sm font-medium text-foreground mb-1.5 block">
                                Khoảng thời gian đặt vé
                            </Label>
                             <div className="grid grid-cols-2 gap-2">
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !startDate && "text-muted-foreground"
                                        )}
                                    >
                                        <Calendar className="mr-2 h-4 w-4" />
                                        {startDate ? format(startDate, "LLL dd, y") : <span>Từ ngày</span>}
                                    </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <CalendarIcon
                                        mode="single"
                                        selected={startDate}
                                        onSelect={setStartDate}
                                        disabled={(date) => endDate ? date > endDate : date > new Date() }
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !endDate && "text-muted-foreground"
                                        )}
                                    >
                                        <Calendar className="mr-2 h-4 w-4" />
                                        {endDate ? format(endDate, "LLL dd, y") : <span>Đến ngày</span>}
                                    </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <CalendarIcon
                                        mode="single"
                                        selected={endDate}
                                        onSelect={setEndDate}
                                        disabled={(date) => startDate ? date < startDate : date > new Date()}
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                             </div>
                        </div>

                        <div className="text-xs text-muted-foreground pt-2 space-y-1">
                            <p>- Quý khách có thể tra cứu lại các vé đã đặt nếu lỡ xóa email chứa thông tin vé hoặc muốn kiểm tra lại các vé đã đặt.</p>
                            <p>- Hệ thống sẽ gửi lại thông tin vé vào email của quý khách.</p>
                        </div>

                        <Button
                            onClick={handleSendOTP}
                            className="w-full"
                        >
                            Gửi mã OTP
                        </Button>
                        </div>
                    )}

                    {lookupStep === 'otp' && (
                        <div className="space-y-4">
                        <div className="text-center mb-4">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-3">
                                <KeyRound size={32} className="text-primary" />
                            </div>
                            <p className="text-muted-foreground text-sm">
                                Mã OTP đã được gửi đến email
                            </p>
                            <p className="text-foreground font-semibold mt-1">{lookupEmail}</p>
                        </div>

                        <div>
                            <Label htmlFor="otp-code" className="block text-sm font-medium text-foreground mb-2 text-center">
                                Nhập mã OTP (6 số)
                            </Label>
                            <Input
                                id="otp-code"
                                type="text"
                                value={otpCode}
                                onChange={(e) => {
                                    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                                    setOtpCode(value);
                                }}
                                placeholder="000000"
                                maxLength={6}
                                className="w-full text-center text-2xl font-mono tracking-[0.5em] placeholder:tracking-normal"
                            />
                        </div>

                        <div className="flex gap-3">
                            <Button
                                onClick={() => setLookupStep('email')}
                                variant="outline"
                                className="w-full"
                            >
                                Quay lại
                            </Button>
                            <Button
                                onClick={handleVerifyOTP}
                                className="w-full"
                            >
                                Xác nhận
                            </Button>
                        </div>

                        <Button
                            onClick={handleSendOTP}
                            variant="link"
                            className="w-full text-sm text-muted-foreground hover:text-primary"
                        >
                            Không nhận được mã? Gửi lại
                        </Button>
                        </div>
                    )}

                    {lookupStep === 'success' && (
                        <div className="text-center space-y-4 py-4">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/20 rounded-full mb-2">
                            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        
                        <h3 className="text-2xl font-bold text-foreground">Xác thực thành công!</h3>
                        
                        <div className="bg-muted rounded-lg p-4 border">
                            <p className="text-muted-foreground text-sm mb-2">
                                Danh sách vé từ <span className="font-semibold text-foreground">{startDate ? format(startDate, "LLL dd, y") : ''}</span> đến <span className="font-semibold text-foreground">{endDate ? format(endDate, "LLL dd, y") : ''}</span> đã được gửi đến:
                            </p>
                            <p className="text-primary font-semibold">{lookupEmail}</p>
                        </div>

                        <p className="text-muted-foreground text-sm">
                            Vui lòng kiểm tra hộp thư (kể cả thư mục spam) để xem chi tiết vé đã đặt.
                        </p>

                        <Button
                            onClick={closeLookupModal}
                            className="w-full mt-4"
                        >
                            Đóng
                        </Button>
                        </div>
                    )}
                    </div>
                </div>
                </div>
            )}
        </>
    )
}

export default Header;
