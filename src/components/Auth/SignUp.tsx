'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function InstagramSignup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    contact: '',
    password: '',
    day: '',
    month: '',
    year: '',
    fullName: '',
    username: ''
  });

 const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  console.log('Form submitted:', formData);
};

const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};


  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Back button */}
        <button 
          className="mb-6 text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
          onClick={() => router.push('/')}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
            Get started on Instagram
          </h1>
          <p className="text-sm sm:text-base text-gray-700">
            Sign up to see photos and videos from your friends.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Mobile number or email */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Mobile number or email address
            </label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Mobile number or email address"
              className="w-full px-4 py-3 sm:py-3.5 text-sm sm:text-base text-gray-700 placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 focus:ring-0 bg-white transition-colors"
              required
            />
          </div>

          {/* Contact info notice */}
          <p className="text-xs sm:text-sm text-gray-700">
            You may receive notifications from us.{' '}
            <a href="#" className="text-[#0095F6] font-semibold hover:text-[#00376B] transition-colors">
              Learn why we ask for your contact information
            </a>
          </p>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-3 sm:py-3.5 text-sm sm:text-base text-gray-700 placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 focus:ring-0 bg-white transition-colors"
              required
            />
          </div>

          {/* Date of birth */}
          <div>
            <label className="flex items-center text-sm font-semibold text-gray-900 mb-2">
              Date of birth
              <button
                type="button"
                className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center border-2 border-gray-900 rounded-full text-gray-900 hover:bg-gray-100 transition-colors"
                title="Why do I need to provide my date of birth?"
              >
                <span className="text-xs font-bold">?</span>
              </button>
            </label>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <select
                name="day"
                value={formData.day}
                onChange={handleChange}
                className="px-3 sm:px-4 py-3 sm:py-3.5 text-sm sm:text-base text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 bg-white appearance-none cursor-pointer transition-colors"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23333' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                  backgroundSize: '12px'
                }}
                required
              >
                <option value="">Day</option>
                {days.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
              <select
                name="month"
                value={formData.month}
                onChange={handleChange}
                className="px-3 sm:px-4 py-3 sm:py-3.5 text-sm sm:text-base text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 bg-white appearance-none cursor-pointer transition-colors"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23333' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                  backgroundSize: '12px'
                }}
                required
              >
                <option value="">Month</option>
                {months.map((month, idx) => (
                  <option key={month} value={idx + 1}>{month}</option>
                ))}
              </select>
              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="px-3 sm:px-4 py-3 sm:py-3.5 text-sm sm:text-base text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 bg-white appearance-none cursor-pointer transition-colors"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23333' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                  backgroundSize: '12px'
                }}
                required
              >
                <option value="">Year</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Full name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full name"
              className="w-full px-4 py-3 sm:py-3.5 text-sm sm:text-base text-gray-700 placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 focus:ring-0 bg-white transition-colors"
              required
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username"
              className="w-full px-4 py-3 sm:py-3.5 text-sm sm:text-base text-gray-700 placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-400 focus:ring-0 bg-white transition-colors"
              required
            />
          </div>

          {/* Contact upload notice */}
          <p className="text-xs sm:text-sm text-gray-700 pt-2">
            People who use our service may have uploaded your contact information to Instagram.{' '}
            <a href="#" className="text-[#0095F6] font-semibold hover:text-[#00376B] transition-colors">
              Learn more
            </a>
            .
          </p>

          {/* Terms notice */}
          <p className="text-xs sm:text-sm text-gray-700">
            By tapping Submit, you agree to create an account and to Instagram's{' '}
            <a href="#" className="text-[#0095F6] font-semibold hover:text-[#00376B] transition-colors">
              Terms
            </a>
            ,{' '}
            <a href="#" className="text-[#0095F6] font-semibold hover:text-[#00376B] transition-colors">
              Privacy Policy
            </a>
            {' '}and{' '}
            <a href="#" className="text-[#0095F6] font-semibold hover:text-[#00376B] transition-colors">
              Cookies Policy
            </a>
            .
          </p>

          {/* Privacy policy description */}
          <p className="text-xs sm:text-sm text-gray-700">
            The{' '}
            <a href="#" className="text-[#0095F6] font-semibold hover:text-[#00376B] transition-colors">
              Privacy Policy
            </a>
            {' '}describes the ways we can use the information we collect when you create an account. For example, we use this information to provide, personalise and improve our products, including ads.
          </p>

          {/* Submit button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-[#0095F6] text-white font-semibold py-3 sm:py-3.5 rounded-full text-sm sm:text-base hover:bg-[#1877F2] transition-colors shadow-sm cursor-pointer"
            >
              Submit
            </button>
          </div>

          {/* Already have account */}
          <button
            type="button"
            className="w-full border border-gray-300 text-gray-900 font-semibold py-3 sm:py-3.5 rounded-full text-sm sm:text-base hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={() => router.push('/')} 
          >
            I already have an account
          </button>
        </form>

        {/* Bottom padding for mobile */}
        <div className="h-8"></div>
      </div>
    </div>
  );
}