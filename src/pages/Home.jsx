import React from 'react'
import Header from '../components/Header'
import Navbar from '../components/Navbar'
import PromoSlider from '../components/ImageSlider'
import { ShoppingCart } from 'lucide-react';
import ProductDetailPage from '../components/ProductDetails';
import ProductDetails from '../components/ProductDetails';
import { getProducts } from '../services/productService';
import { useState, useEffect } from 'react';
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";




const Home = () => {

    const [products, setProducts] = useState([]);
    const { addToCart } = useCart();
    const navigate = useNavigate();



    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                console.log("Products data:", data); // Check the full response
                console.log("First product image:", data[0]?.images); // Check image value
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);
    return (
        <>
            {/* // Navigation and stuff */}
            <section>
               {/* <Header /> */}
                <Navbar />
            </section>

            {/* hero section */}
            <PromoSlider />

            {/* categories */}
            {/* <section className="flex flex-col items-center py-4 px-12">
                <div className="flex flex-row items-start justify-start w-full">
                    <p className="text-2xl text-black font-semibold font-['Homemade_Apple']">Featured Categories</p>
                </div>

                <div className="flex flex-row items-center justify-between w-full">

                    <div className="flex flex-col items-center justify-between w-full">
                        <div className="h-[64px]">
                            <img src="/donuts.png" alt="" className='w-20 h-20' />
                        </div>
                        <p className="text-base text-black">Donuts</p>
                    </div>

                    <div className="flex flex-col items-center justify-between w-full">
                        <div className="h-[64px]">
                            <img src="/milkshake.png" alt="" className='w-20 h-20' />
                        </div>
                        <p className="text-base text-black">Milkshakes</p>
                    </div>

                    <div className="flex flex-col items-center justify-between w-full">
                        <div className="h-[64px]">
                            <img src="/ckaesy.png" alt="" className='w-20 h-20' />
                        </div>
                        <p className="text-base text-black">Cakes</p>
                    </div>

                    <div className="flex flex-col items-center justify-between w-full">
                        <div className="h-[64px]">
                            <img src="/bread.png" alt="" className='w-20 h-20' />
                        </div>
                        <p className="text-base text-black">Bread</p>
                    </div>
                </div>

            </section> */}

            {/* products section */}
            <section className="flex flex-col items-center justify-between py-4 px-12 w-full">
                <div className="flex flex-row items-center justify-between w-full">
                     <div className="flex flex-row items-start justify-start w-full py-4 font-['Quicksand']">
                    <p className="text-3xl text-black font-bold ">Popular Products</p>
                </div>

                 <div className="flex flex-row items-end justify-end w-full py-4 font-['Quicksand'] gap-4 ">
                    <p className="text-base text-black font-semibold ">All</p>
                    <p className="text-base text-black font-semibold ">Cakes</p>
                     <p className="text-base text-black font-semibold ">Donuts</p>
                      <p className="text-base text-black font-semibold ">Milkshakes</p>
                </div>


                </div>
               
                {/* outer wrapper */}
               <div className="grid grid-cols-5 gap-4 auto-rows-fr">
  {products.map((product, index) => (
    <div
      key={index}
      className="relative h-full transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1 cursor-pointer"
    >
      <div className="flex flex-col justify-between h-full w-full border border-[#3d1f14]/26 rounded-lg px-4 py-4">

        <div className="flex items-center justify-center w-32 h-32 mb-4 mx-auto">
          <img
            src={`http://localhost:8000/static/images/${product.images}`}
            alt=""
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        <div className="flex flex-col gap-1 flex-grow">
          <p className="text-base text-[#3d1f14]">{product.name}</p>

          <div className="flex items-center gap-2 text-[#3d1f14]">
            <img src="/rates.png" alt="" />
            3
          </div>

          <p className="line-clamp-2 text-sm">{product.description}</p>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <p className="text-lg text-red-500 font-bold">${product.price}</p>
            <p className="text-sm line-through text-black">$34.56</p>
          </div>

          <button
            onClick={() => {
              addToCart(product);
              navigate("/checkout");
            }}
            className="bg-[#7A4E2F] flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-[#3d1f14]"
          >
            <ShoppingCart className="text-white w-4" />
            <p className="text-sm text-white">Add</p>
          </button>
        </div>
      </div>
    </div>
  ))}
</div>



            </section>

            <ProductDetails />



        </>
    )

}

export default Home
