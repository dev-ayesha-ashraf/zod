/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */

'use client'

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signUpSchema } from '@/schemas/userFormSchema';
import { useRouter } from 'next/navigation';

const UserForm: React.FC = () => {
    const router = useRouter();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(signUpSchema)
    });

    const onSubmit = (data: any) => {
        console.log('Validated Form Data:', data);
        router.push('/register');
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-100 via-white to-pink-100 px-4">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
                <h2 className="col-span-1 sm:col-span-2 text-2xl sm:text-3xl font-bold text-gray-800 text-center mb-4 sm:mb-6">
                    User Registration
                </h2>

                {/* Username */}
                <div className="flex flex-col relative">
                    <input
                        type="text"
                        {...register("username")}
                        placeholder=" "
                        className="peer px-3 pt-4 pb-1 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition text-gray-800 text-sm"
                    />
                    <label className="absolute left-3 top-1 text-gray-500 text-xs transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-gray-600 peer-focus:text-xs">
                        Username
                    </label>
                    {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
                </div>

                {/* Email */}
                <div className="flex flex-col relative">
                    <input
                        type="email"
                        {...register("email")}
                        placeholder=" "
                        className="peer px-3 pt-4 pb-1 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition text-gray-800 text-sm"
                    />
                    <label className="absolute left-3 top-1 text-gray-500 text-xs transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-gray-600 peer-focus:text-xs">
                        Email
                    </label>
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                {/* Birthdate */}
                <div className="flex flex-col relative">
                    <input
                        type="date"
                        {...register("birthdate")}
                        className="peer px-3 pt-4 pb-1 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition text-gray-800 text-sm"
                    />
                    <label className="absolute left-3 top-1 text-gray-500 text-xs transition-all peer-focus:top-1 peer-focus:text-gray-600 peer-focus:text-xs">
                        Birthdate
                    </label>
                    {errors.birthdate && <p className="text-red-500 text-xs mt-1">{errors.birthdate.message}</p>}
                </div>

                {/* Phone */}
                <div className="flex flex-col relative">
                    <input
                        type="text"
                        {...register("phone")}
                        placeholder=" "
                        className="peer px-3 pt-4 pb-1 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition text-gray-800 text-sm"
                    />
                    <label className="absolute left-3 top-1 text-gray-500 text-xs transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-gray-600 peer-focus:text-xs">
                        Phone
                    </label>
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                {/* Password */}
                <div className="flex flex-col relative">
                    <input
                        type="password"
                        {...register("password")}
                        placeholder=" "
                        className="peer px-3 pt-4 pb-1 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition text-gray-800 text-sm"
                    />
                    <label className="absolute left-3 top-1 text-gray-500 text-xs transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-gray-600 peer-focus:text-xs">
                        Password
                    </label>
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                </div>

                {/* Gender */}
                <div className="flex flex-col relative">
                    <select
                        {...register("gender")}
                        className="px-3 py-1 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition text-gray-800 text-sm"
                    >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                    {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>}
                </div>

                {/* Website */}
                <div className="flex flex-col relative">
                    <input
                        type="url"
                        {...register("url")}
                        placeholder=" "
                        className="peer px-3 pt-4 pb-1 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition text-gray-800 text-sm"
                    />
                    <label className="absolute left-3 top-1 text-gray-500 text-xs transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-gray-600 peer-focus:text-xs">
                        Website
                    </label>
                    {errors.url && <p className="text-red-500 text-xs mt-1">{errors.url.message}</p>}
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    className="col-span-1 sm:col-span-2 bg-indigo-600 text-white py-2.5 rounded-xl hover:bg-indigo-700 shadow-md transition font-semibold mt-3 text-sm sm:text-base"
                >
                    Register
                </button>
            </form>
        </div>
    );
};

export default UserForm;
