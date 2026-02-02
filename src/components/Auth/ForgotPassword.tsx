'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FindAccount() {
  const router = useRouter();
  const [accountInfo, setAccountInfo] = useState('');

 const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  console.log('Finding account for:', accountInfo);
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setAccountInfo(e.target.value);
};


  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl">
        {/* Back button */}
        <button
          onClick={() => router.push('/')}  
          className="mb-8 sm:mb-12 text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <svg 
            className="w-6 h-6 sm:w-7 sm:h-7" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M15 19l-7-7 7-7" 
            />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Find Your Account
          </h1>
          <p className="text-sm sm:text-base text-gray-700">
            Enter your mobile number, username or email address.{' '}
            <a 
              href="#" 
              className="text-[#1877F2] hover:text-[#0e5fc7] font-semibold transition-colors"
            >
              Can't reset your password?
            </a>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Input field */}
          <div>
            <input
              type="text"
              value={accountInfo}
              onChange={handleChange}
              placeholder="Mobile number, username or email address"
              className="w-full px-4 sm:px-5 py-4 sm:py-5 text-sm sm:text-base text-gray-900 placeholder-gray-500 border border-gray-300 rounded-xl sm:rounded-2xl focus:outline-none focus:border-gray-400 focus:ring-0 bg-gray-50 transition-colors"
              required
            />
          </div>

          {/* Notice text */}
          <p className="text-xs sm:text-sm text-gray-700 -mt-2">
            You may receive WhatsApp and SMS notifications from us for security and login purposes.
          </p>

          {/* Continue button */}
          <button
            type="submit"
            className="w-full bg-[#1877F2] text-white font-semibold py-4 sm:py-5 rounded-full text-sm sm:text-base hover:bg-[#0e5fc7] transition-colors shadow-sm hover:shadow-md cursor-pointer"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
