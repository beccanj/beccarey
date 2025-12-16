import React from 'react'
import { useState } from 'react';

const Header = () => {
    const [openCurrency, setOpenCurrency] = useState(false);




    return (
        <div className='flex flex-row justify-between w-full px-12 py-1 border-b border-gray-200  '>
            {/* 1st leeft part */}
            <div className="flex items-center justify-start flex-row">
                <div className="flex items-center gap-4 text-xs text-gray-500">
                    <a className='hover:font-bold cursor-pointer' href="">About</a>
                    <a className='hover:font-bold cursor-pointer' href="">Wishlist</a>
                    <a className='hover:font-bold cursor-pointer' href="">My Account</a>
                    <p>|</p>
                    <p>We deliver every day from <span className="text-[#3d1f14] font-bold">7:00AM </span>TO <span className="text-[#3d1f14] font-bold">10:00PM</span></p>
                </div>
            </div>
            {/* 2nd right part */}
            <div className="flex items-center justify-start flex-row">
                <div className="flex items-center gap-4 text-xs text-gray-500">

                    <a href="" className='' id="dropdownHoverButton" data-dropdown-toggle="dropdownHover" data-dropdown-trigger="hover">English</a>

                    <div className="relative">
                        <button
                            onClick={() => setOpenCurrency(!openCurrency)}
                            className="flex items-center gap-1 hover:underline"
                        >
                            USD
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeWidth="2" d="m19 9-7 7-7-7" />
                            </svg>
                        </button>

                        {openCurrency && (
                            <div className="absolute mt-2 bg-white w-20 shadow-md rounded">
                                <p className="px-3 py-2 text-xs hover:bg-gray-100 cursor-pointer">
                                    KES
                                </p>
                                <p className="px-3 py-2 text-xs hover:bg-gray-100 cursor-pointer">
                                    USD
                                </p>
                            </div>
                        )}
                    </div>
                    <a href="">Order Tracking</a>

                </div>
            </div>

        </div>
    )
}

export default Header
