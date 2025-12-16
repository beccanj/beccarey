import { useState, useEffect } from "react";

export default function PromoSlider() {
    const [current, setCurrent] = useState(0);

    const slides = [
        // Slide 1
        <div className="relative rounded-[30px] w-full h-[400px] overflow-hidden py-20 px-18">
            <img
                src="/bg-dont.png"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-start justify-center text-white px-12 gap-4">
                <p className='text-6xl drop-shadow-lg'>Don't miss amazing <br /><span className="font-['Homemade_Apple'] text-5xl">Beccarey</span> deals!</p>
                <p className='text-2xl drop-shadow-lg mt-2'>Special discounts on yummy croissants!</p>

                <div className="flex flex-row items-stretch justify-center  ">
                   

                    <div className=" gap-3 px-5 py-3 flex items-center justify-between rounded-lg bg-[#3d1f14] hover:bg-[#3d1f14]/50 cursor-pointer">
                        
                        Shop Now
                        <img src="gift.svg" className="w-5" alt="" /></div>
                </div>
            </div>
        </div>,

        // Slide 2
        <div className="relative rounded-[30px] w-full h-[400px] overflow-hidden py-20 px-18">
            <img
                src="/hero-3.png"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-start justify-center text-white px-12 gap-4">
                <p className='text-6xl drop-shadow-lg '>Fresh Cakes<br />Big Discount</p>
                <p className='text-2xl drop-shadow-lg mt-2'>Save upto 50% off on your first order!</p>

                {/* <div className="flex flex-row items-stretch justify-center  mt-8">
                    <div className="bg-white flex flex-row px-4 py-4 justify-between rounded-l-[30px] items-center">
                        <input
                            type="text"
                            placeholder="Enter Mail"
                            className="bg-transparent outline-none text-gray-700 text-sm w-full"
                        />
                    </div>

                    <div className="bg-[#7A4E2F] px-4 py-2 rounded-r-[30px] flex items-center justify-center">Subscribe</div>
                </div> */}

                <div className=" gap-3 px-5 py-3 flex items-center justify-between rounded-lg bg-[#3d1f14] hover:bg-[#3d1f14]/50 cursor-pointer ">
                        
                        Shop Now
                        <img src="gift.svg" className="w-5" alt="" /></div>
                


                
            </div>
        </div>




    ];

    // Auto-slide every 4 sec
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="flex flex-col items-center py-4 px-12 w-full">
            <div className="flex flex-row items-center justify-between gap-4 w-full">

                <div className="flex flex-col px-8 items-start justify-start border-1 border-[#3d1f41]/20  w-[298px] h-[400px] rounded-[15px]">
                    <div className="py-4">
                        <h1 className="text-2xl font-bold">Category</h1>
                    </div>

                    <div className="h-0.25 w-30 bg-gray-200 mb-6"></div>
                    {/* spawn categories here */}
                    <div className="flex justify-between w-full items-center border-1 border-[#3d1f41]/20 hover:bg-[#D76A03]/20 px-5 py-2 rounded-[5px] mb-4">
                        <div className="flex justify-start items-center gap-3 cursor-pointer text-sm w-full ">
                            <img src="/cake-dark.svg" className=" w-5 h-5" alt="" />Cakes
                        </div>
                        <span className=" w-[14px] h-[14px] p-2.5
        flex items-center justify-center bg-[#3d1f41]/50 text-white text-xs rounded-full">
                            2
                        </span>
                    </div>
                    {/* spawn cat end here */}

                    <div className="flex justify-between w-full items-center border-1 border-[#3d1f41]/20 hover:bg-[#D76A03]/20 px-5 py-2 rounded-[5px] mb-4">
                        <div className="flex justify-start items-center gap-3 cursor-pointer text-sm w-full ">
                            <img src="/cake-dark.svg" className=" w-5 h-5" alt="" />Donuts
                        </div>
                        <span className=" w-[14px] h-[14px] p-2.5
        flex items-center justify-center bg-[#3d1f14]/50 text-white text-xs rounded-full">
                            1
                        </span>
                    </div>
                    <div className="flex justify-between w-full items-center border-1 border-[#3d1f41]/20 hover:bg-[#D76A03]/20 px-5 py-2 rounded-[5px] mb-4">
                        <div className="flex justify-start items-center gap-3 cursor-pointer text-sm w-full ">
                            <img src="/cake-dark.svg" className=" w-5 h-5" alt="" />Milkshakes
                        </div>
                        <span className=" w-[14px] h-[14px] p-2.5
        flex items-center justify-center bg-[#3d1f14]/50 text-white text-xs rounded-full">
                            9+
                        </span>
                    </div>

                    <div className="flex justify-between w-full items-center border-1 border-[#3d1f41]/20 hover:bg-[#D76A03]/20 px-5 py-2 rounded-[5px] mb-4">
                        <div className="flex justify-start items-center gap-3 cursor-pointer text-sm w-full ">
                            <img src="/cake-dark.svg" className=" w-5 h-5" alt="" /><p className="line-clamp-1">Hot Beverages</p>
                        </div>
                        <span className=" w-[14px] h-[14px] p-2.5
        flex items-center justify-center bg-[#3d1f14]/50 text-white text-xs rounded-full">
                            5
                        </span>
                    </div>


                </div>

                {/* Slider container */}
                <div className="relative w-full h-[400px] rounded-[30px] overflow-hidden ">

                    {slides.map((slide, index) => (
                        <div
                            key={index}
                            className={`
                            absolute inset-0 transition-opacity duration-700
                            ${current === index ? "opacity-100 z-10" : "opacity-0 z-0"}
                        `}
                        >
                            {slide}
                        </div>
                    ))}
                </div>
            </div>



            {/* Dots */}
            <div className="flex gap-3 mt-4">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`
                            w-3 h-3 rounded-full transition-all
                            ${current === i ? "bg-[#E08B41] scale-125" : "bg-gray-300"}
                        `}
                    />
                ))}
            </div>

        </section>
    );
}
