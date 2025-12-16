import { useState } from 'react';

const ProductDetails = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);


    return (
        <>
        
        <section className="flex flex-row items-center">
            {/* image side */}
            <div className="flex flex-col items-center justify-start">

                <div className="flex flex-row items-center bg-gray-200">
                    <img src="" alt="" />
                    <div className="flex flex-col items-center">
                        <div className="bg-gray-200 p-1"></div>
                        <div className="bg-gray-200 p-1"></div>
                    </div>
                </div>
            </div>

            {/* text-side */}
            <div className="flex-col flex items-center">
               


            </div>
        </section>
        </>
       
    )
}


export default ProductDetails;