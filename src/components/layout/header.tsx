'use client';
import React, { useState, useEffect } from 'react';
import { Search, Film, X, Ticket } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const Header = () => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
    const [searchExpanded, setSearchExpanded] = useState(false);
    const [ticketLookupOpen, setTicketLookupOpen] = useState(false);
    const [lookupStep, setLookupStep] = useState('email');
    const [lookupEmail, setLookupEmail] = useState('');
    const [lookupDateFrom, setLookupDateFrom] = useState('');
    const [lookupDateTo, setLookupDateTo] = useState('');
    const [otpCode, setOtpCode] = useState('');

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
        if (!lookupEmail || !lookupDateFrom || !lookupDateTo) {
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
          setLookupDateFrom('');
          setLookupDateTo('');
          setOtpCode('');
        }, 300);
      };

    return (
        <>
            <header className="bg-gradient-to-b from-red-950/30 to-black backdrop-blur-sm shadow-2xl sticky top-0 z-20 border-b border-red-900/20">
                <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                    <div className="bg-red-600 p-2 rounded-lg shadow-lg shadow-red-600/50">
                        <Film className="text-white" size={24} />
                    </div>
                    <h1 className="text-2xl font-bold text-white">
                        Cinema<span className="text-red-600">Booking</span>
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
                            className="w-full pl-3 pr-10 py-2 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                            />
                        )}
                        <button
                            onClick={() => setSearchExpanded(!searchExpanded)}
                            className={`${searchExpanded ? 'absolute right-2' : ''} p-2 bg-gray-900 hover:bg-gray-800 rounded-lg transition border border-gray-800`}
                        >
                            <Search size={18} className="text-gray-400" />
                        </button>
                        </div>
                    </div>

                    <button
                        onClick={() => setTicketLookupOpen(true)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition font-medium text-sm shadow-lg shadow-red-600/30"
                    >
                        Tra cứu vé
                    </button>
                    </div>
                </div>
                </div>
            </header>

            {ticketLookupOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 w-full max-w-md overflow-hidden">
                    <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Ticket size={24} className="text-white" />
                        <h2 className="text-xl font-bold text-white">Tra cứu vé</h2>
                    </div>
                    <button
                        onClick={closeLookupModal}
                        className="p-1 hover:bg-white/20 rounded-lg transition"
                    >
                        <X size={20} className="text-white" />
                    </button>
                    </div>

                    <div className="p-6">
                    {lookupStep === 'email' && (
                        <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                            Email đặt vé
                            </label>
                            <input
                            type="email"
                            value={lookupEmail}
                            onChange={(e) => setLookupEmail(e.target.value)}
                            placeholder="example@email.com"
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Từ ngày
                            </label>
                            <input
                                type="date"
                                value={lookupDateFrom}
                                onChange={(e) => setLookupDateFrom(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                            />
                            </div>
                            <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Đến ngày
                            </label>
                            <input
                                type="date"
                                value={lookupDateTo}
                                onChange={(e) => setLookupDateTo(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                            />
                            </div>
                        </div>

                        <button
                            onClick={handleSendOTP}
                            className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition font-semibold text-white shadow-lg shadow-red-600/30 mt-2"
                        >
                            Gửi mã OTP
                        </button>
                        </div>
                    )}

                    {lookupStep === 'otp' && (
                        <div className="space-y-4">
                        <div className="text-center mb-4">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600/20 rounded-full mb-3">
                            <Ticket size={32} className="text-red-600" />
                            </div>
                            <p className="text-gray-300 text-sm">
                            Mã OTP đã được gửi đến email
                            </p>
                            <p className="text-white font-semibold mt-1">{lookupEmail}</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                            Nhập mã OTP (6 số)
                            </label>
                            <input
                            type="text"
                            value={otpCode}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                                setOtpCode(value);
                            }}
                            placeholder="000000"
                            maxLength={6}
                            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-center text-2xl font-mono tracking-widest placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                            onClick={() => setLookupStep('email')}
                            className="flex-1 px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition font-semibold text-white"
                            >
                            Quay lại
                            </button>
                            <button
                            onClick={handleVerifyOTP}
                            className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition font-semibold text-white shadow-lg shadow-red-600/30"
                            >
                            Xác nhận
                            </button>
                        </div>

                        <button
                            onClick={handleSendOTP}
                            className="w-full text-sm text-gray-400 hover:text-red-500 transition"
                        >
                            Gửi lại mã OTP
                        </button>
                        </div>
                    )}

                    {lookupStep === 'success' && (
                        <div className="text-center space-y-4 py-4">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600/20 rounded-full mb-2">
                            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        
                        <h3 className="text-2xl font-bold text-white">Xác thực thành công!</h3>
                        
                        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                            <p className="text-gray-300 text-sm mb-2">
                            Danh sách vé từ <span className="font-semibold text-white">{lookupDateFrom}</span> đến <span className="font-semibold text-white">{lookupDateTo}</span> đã được gửi đến:
                            </p>
                            <p className="text-red-500 font-semibold">{lookupEmail}</p>
                        </div>

                        <p className="text-gray-400 text-sm">
                            Vui lòng kiểm tra hộp thư (kể cả thư mục spam) để xem chi tiết vé đã đặt.
                        </p>

                        <button
                            onClick={closeLookupModal}
                            className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition font-semibold text-white shadow-lg shadow-red-600/30 mt-4"
                        >
                            Đóng
                        </button>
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
