"use client";

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function InstagramLogin() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-[935px] flex items-center justify-center gap-8">

        {/* Left side - Phone mockup image */}
        <div className="hidden lg:block flex-shrink-0">
          <div className="w-[380px] h-[581px] relative">
            <Image
              src="/assets/images/instagram-phone-mockup.png"
              alt="Instagram App"
              width={380}
              height={581}
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="w-full max-w-[350px] flex flex-col items-center flex-shrink-0">
          {/* Instagram logo */}
          <div className="mb-10">
            <h1 className="text-5xl text-center font-[cursive] tracking-wide"
              style={{ fontFamily: 'Billabong, cursive, sans-serif' }}>
              Instagram
            </h1>
          </div>

          {/* Login form */}
          <div className="w-full bg-white border border-gray-300 px-10 py-8 rounded-sm">
            <form className="space-y-2">
              <input
                type="text"
                placeholder="Phone number, username or email address"
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-sm bg-gray-50 focus:outline-none focus:border-gray-400 focus:bg-white placeholder:text-gray-500"
              />

              {/* Password input */}
              <input
                type="password"
                placeholder="Password"
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-sm bg-gray-50 focus:outline-none focus:border-gray-400 focus:bg-white placeholder:text-gray-500"
              />

              {/* Login button */}
              <button
                type="submit"
                className="w-full bg-[#4CB5F9] text-white font-semibold py-2 rounded-lg text-sm hover:bg-[#3AA0E3] transition-colors mt-4 cursor-pointer"
              >
                Log in
              </button>
            </form>

            {/* OR divider */}
            <div className="flex items-center my-5">
              <div className="flex-1 border-t border-gray-300"></div>
              <div className="px-4 text-gray-500 font-semibold text-sm">OR</div>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            {/* Facebook login */}
            <a
              href="https://www.facebook.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 text-[#385185] font-semibold text-sm hover:text-[#2d4373] transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Log in with Facebook
            </a>

            {/* Forgot password */}
            <div className="text-center mt-6">
              <a onClick={() => router.push('/forgotpassword')}
                className="text-xs text-[#00376B] hover:underline cursor-pointer">
                Forgotten your password?
              </a>
            </div>
          </div>

          {/* Sign up box */}
          <div className="w-full bg-white border border-gray-300 px-10 py-6 mt-3 text-center rounded-sm">
            <p className="text-sm">
              Don&apos;t have an account?{' '}
              <a onClick={() => router.push('/signup')}
                className="text-[#4CB5F9] font-semibold hover:underline cursor-pointer">
                Sign up
              </a>
            </p>
          </div>

          {/* Get the app */}
          <div className="w-full mt-3">
            <p className="text-center text-sm mb-1">Get the app</p>
            <div className="flex justify-center gap-2">
              {/* Google Play Badge */}
              <a href="https://play.google.com/store/apps/details?id=com.instagram.android"
                className="hover:opacity-80 transition-opacity ">
                <div className="h-10 px-4 bg-black rounded-md flex items-center justify-center gap-2">

                  <div className="w-5 h-5 relative">
                    <Image
                      src="/assets/images/googleplaylogo.png"
                      alt="Google Play"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-white text-[8px] leading-none">GET IT ON</span>
                    <span className="text-white text-xs font-semibold leading-tight">Google Play</span>
                  </div>
                </div>
              </a>

              {/* Microsoft Store Badge */}
              <a href="https://apps.microsoft.com/detail/9NBLGGH5L9XT?hl=en&gl=IN&ocid=pdpshare"
                className="hover:opacity-80 transition-opacity">
                <div className="h-10 px-4 bg-black rounded-md flex items-center justify-center gap-2">

                  <div className="w-5 h-5 relative">
                    <Image
                      src="/assets/images/microsoftlogo.png"
                      alt="Microsoft Store"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-white text-[8px] leading-none">Get it from</span>
                    <span className="text-white text-xs font-semibold leading-tight">Microsoft</span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}