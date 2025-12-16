import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import LoginModal from './LoginPopup';
import { useCart } from '../context/CartContext';
import { useNavigate } from "react-router-dom";


const Navbar = () => {
    const [showLogin, setShowLogin] = useState(false);
    const [openCat, setOpenCat] = useState(false);
    const [openCat2, setOpenCat2] = useState(false);
    const navigate = useNavigate();
    const { cart } = useCart();

    return (

        <>

            <div className=''>
                <div className="flex flex-row justify-between w-full px-12 py-10 h-[41px] items-center ">

                    <Link to='/'>
                        <img src="beccary-logo (1).png" className='w-29 w-29 overflow-hidden' alt="" />

                    </Link>



                    <div className=" flex flex-row px-4 py-2 justify-between rounded-lg border-1 border-[#3d1f14]/20 items-center w-1/2">
                        <input
                            type="text"
                            placeholder="Search products"
                            className="bg-transparent outline-none text-gray-700 text-sm w-full"
                        />
                        <img src="Search Button.svg" alt="" className="ml-2 cursor-pointer" />
                    </div>


                    <div className="flex flex-row items-stretch  justify-end">
                        <div className='flex flex-row justify-start items-center gap-x-4'>
                            <div className='flex flex-row'>
                                <img src="727.svg" className='w-8' alt="" />
                                <div onClick={() => setShowLogin(true)} className="flex flex-col items-start text-gray-500 hover:text-gray-700 hover:font-bold transition cursor-pointer transition-colors">
                                    <p className="text-[10px]">Sign In</p>
                                    <p className="text-xs">Account</p>
                                </div>

                            </div>

                            <div className="relative hover:scale-105">


                                {/* <img src="/728.svg" alt="" /> */}
                                {/* <img src="/729.svg" alt="" className='absolute -top-1 -right-1.5' /> */}
                            </div>

                            <div className="relative flex items-center justify-center cursor-pointer hover:scale-105">
                                <button
                                    onClick={() => navigate("/checkout")}
                                    className="text-gray-600 hover:text-gray-800 relative flex items-center justify-center text-center mx-auto"

                                >
                                    <img src="/730.svg" className='w-8' alt="" />
                                    {cart.length > 0 && (
                                        <span className="absolute -top-[2px] -right-[4px] w-[14px] h-[14px]
        flex items-center justify-center bg-red-500 text-white text-[10px] rounded-full">
                                            {cart.length}
                                        </span>
                                    )}
                                </button>
                            </div>

                            {/* <img src="/730.svg" className='hover:scale-105' alt="" /> */}
                        </div>
                        <div>

                        </div>
                        <div >

                        </div>
                    </div>

                </div>

                {/* part below serach meanu */}
                {/* <div className='flex flex-row items-center justify-between px-12 border-b border-gray-200 pb-3.5 '> */}
                    {/* 1ts part */}
                    {/* <div className="relative">

                        <button onClick={() => setOpenCat(!openCat)} className="flex items-center flex-row border border-gray-200 bg-[#3d1f14] px-4 py-2 rounded-lg justify-between ">
                            <div className="flex flex-row items-center justify-center gap-2 ">
                                <img src="__before.svg" alt="" />
                                <p className='text-white text-sm'>Browse Categories</p>
                            </div>
                            <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7" /></svg>
                        </button>

                        {(openCat && (

                            <div className="absolute mt-2 bg-[#3d1f14]  shadow-md rounded z-20 w-full text-white">
                                <div className="flex justify-start items-center hover:bg-[#D76A03] px-3 py-2 gap-3 cursor-pointer text-sm">
                                    <img src="/cupcake.svg" className=" w-5 h-5" alt="" />                                Cakes
                                </div>
                                <div className="flex justify-start items-center hover:bg-[#D76A03] px-3 py-2 gap-3 cursor-pointer text-sm">
                                    <img src="/sweet-food.svg" className=" w-5 h-5" alt="" />                                Donuts
                                </div>
                                <div className="flex justify-start items-center hover:bg-[#D76A03] px-3 py-2 gap-3 cursor-pointer text-sm">
                                    <img src="/milkshake.svg" className=" w-5 h-5" alt="" />                                Milkshakes
                                </div>
                            </div>
                        ))}
                    </div> */}

                    {/* nav items */}
                    {/* <div className="flex items-center gap-4 text-gray-500">
                        <Link to='/' className="flex flex-row items-center justify-between hover:underline transition ">
                            Home
                        </Link>

                        <div className="relative">

                            <button onClick={() => setOpenCat2(!openCat2)} className="flex flex-row items-center justify-between hover:underline transition cursor-pointer">
                                Shop                            <svg class="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7" /></svg>
                            </button>
                            {(openCat2 && (

                                <div className="absolute mt-2 bg-[#B27C66] shadow-md rounded z-20 w-35 shadow-lg text-white">
                                    <div className="flex justify-start items-center hover:bg-[#D76A03]  px-3 py-2 gap-3 cursor-pointer text-sm">
                                        <img src="/cupcake.svg" className=" w-5 h-5" alt="" />                                Cakes
                                    </div>
                                    <div className="flex justify-start items-center hover:bg-[#D76A03] px-3 py-2 gap-3 cursor-pointer text-sm">
                                        <img src="/sweet-food.svg" className=" w-5 h-5" alt="" />                                Donuts
                                    </div>
                                    <div className="flex justify-start items-center hover:bg-[#D76A03] px-3 py-2 gap-3 cursor-pointer text-sm">
                                        <img src="/milkshake.svg" className=" w-5 h-5" alt="" />                                Milkshakes
                                    </div>
                                </div>
                            ))}
                        </div>




                        <a href="" className='hover:underline transition'>Blog</a><a href="" className='hover:underline transition'>Contact</a>
                    </div> */}

                    {/* <div className="flex items-center gap-2 text-gray-500">
                        <a href="" className='hover:underline transition'>Trending Products</a>
                    </div> */}
                {/* </div> */}


            </div>




            {/* login modal */}
            <LoginModal
                isOpen={showLogin}
                onClose={() => setShowLogin(false)}
            />
        </>
    )

}

export default Navbar
