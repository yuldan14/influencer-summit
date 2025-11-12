'use client'
import React from 'react'
import Image from 'next/image'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const Demografi = () => {
    const genderData = [
        { name: 'Male', value: 45 },
        { name: 'Female', value: 55 },
    ]
    const COLORS = ['#00B4D8', '#FF2E63']

    return (
        <div className='bg-[#004AAD] w-full min-h-screen text-white'>
            {/* Title */}
            <div className='w-full flex justify-center pt-20 px-4'>
                <p className='text-3xl md:text-5xl font-bold text-center'>
                    User Demographics of GCH Ecosystem
                </p>
            </div>

            {/* Map of Indonesia */}
            <div className='w-full flex justify-center mt-12 px-4'>
                <Image
                    src='/indonesia.png'
                    alt='indonesia'
                    width={8000}
                    height={8000}
                    unoptimized
                    className='w-full max-w-[500px] md:max-w-[800px] h-auto'
                />
            </div>

            {/* Demographic Section */}
            <div className='flex justify-center mt-16 px-4'>
                <div className='rounded-2xl p-6 md:p-10 w-full max-w-[850px] flex flex-col md:flex-row justify-between items-center '>
                    
                    {/* Left - Generation */}
                    <div className='mb-8 md:mb-0 md:text-left text-center font-sans'>
                        <h2 className='text-xl md:text-2xl font-bold mb-4'>
                            Generation Year of Birth
                        </h2>
                        <ul className='space-y-3 text-base md:text-lg'>
                            <li className='flex justify-between md:w-64 w-full px-4 md:px-0'>
                                <span>GEN X (1961–1980)</span><span>5%</span>
                            </li>
                            <li className='flex justify-between md:w-64 w-full px-4 md:px-0'>
                                <span>Millennials (1981–1995)</span><span>40%</span>
                            </li>
                            <li className='flex justify-between md:w-64 w-full px-4 md:px-0'>
                                <span>GEN Z (1996–2010)</span><span>45%</span>
                            </li>
                            <li className='flex justify-between md:w-64 w-full px-4 md:px-0'>
                                <span>GEN Alpha (2010–2024)</span><span>10%</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right - Gender (Recharts) */}
                    <div className='flex flex-col items-center'>
                        <div className='w-[180px] h-[180px] md:w-[200px] md:h-[200px]'>
                            <ResponsiveContainer width='100%' height='100%'>
                                <PieChart>
                                    <Pie
                                        data={genderData}
                                        cx='50%'
                                        cy='50%'
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={3}
                                        dataKey='value'
                                    >
                                        {genderData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Gender Label */}
                        <div className='flex flex-col items-center mt-4 text-base md:text-lg space-y-2'>
                            <div className='flex items-center space-x-2'>
                                <span className='w-3 h-3 rounded-full bg-[#00B4D8]'></span>
                                <span>Male 45%</span>
                            </div>
                            <div className='flex items-center space-x-2'>
                                <span className='w-3 h-3 rounded-full bg-[#FF2E63]'></span>
                                <span>Female 55%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Demografi
