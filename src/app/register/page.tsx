'use client'

import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

const RegisteredSuccess = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-100 via-white to-pink-100 px-4 animate-fadeIn">
      <div className="flex flex-col items-center bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
        <CheckCircleIcon className="w-20 h-20 text-green-500 mb-6 animate-bounce" />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-2 text-center">
          Registered Successfully!
        </h1>
        <p className="text-gray-500 text-sm sm:text-base text-center">
          Thank you for registering. You can now explore your dashboard or continue to the homepage.
        </p>
      </div>
    </div>
  );
};

export default RegisteredSuccess;
