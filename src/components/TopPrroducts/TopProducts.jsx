import React from 'react'
import img1 from '../../assets/shirt/shirt.png'
import img2 from '../../assets/shirt/shirt2.png'
import img3 from '../../assets/shirt/shirt3.png'
import { FaStar } from 'react-icons/fa6';

const ProductData=[
    {
        id:1,
        img:img1,
        title:"Casual Wear",
        desc:"rem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua"
    },
    {
        id:2,
        img:img2,
        title:"Printed Shirt",
        desc:"rem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua"
    },
    {
        id:3,
        img:img3,
        title:"Women Shirt",
        desc:"rem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua"
    },
];

function TopProducts({handleOrderPopup}) {
  return (
    <div>
        <div className='container'>
            {/* header section */}
            <div className='text-left mb-24'>
                <p className='text-sm text-primary '> Top Rated Products for you</p>
                <h1 className='text-3xl font-bold'>Best Products</h1>
                <p className='text-xs text-gray-400 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic voluptas maiores aspernatur optio tenetur quaerat quibusdam, eligen</p>
            </div>
            {/* body section */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center ' >
                {ProductData.map((data)=>(
                    <div className='rounded-2xl bg-white dark:bg-gray-800 dark:text-white hover:bg-black/80  dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px] '>
                        {/* img section */}
                        <div className='h-[100px]'>
                            <img className='max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105  ' src={data.img} alt='' />
                        </div>
                        {/* detail section */}
                        <div className='p-4 text-center'>
                            {/* star rating */}

                            <div className='w-full flex items-center justify-center gap-1 '>
                                <FaStar className='text-yellow-500'/>
                                <FaStar className='text-yellow-500'/>
                                <FaStar className='text-yellow-500'/>
                                <FaStar className='text-yellow-500'/>                                
                            </div>
                            <h1 className='text-xl font-bold '>{data.title}</h1>
                            <p className='text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2 dark:text-gray-400'>{data.desc}</p>
                            <button onClick={handleOrderPopup} className='bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary   '>
                                Order Now 
                            </button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
      
    </div>
  )
}

export default TopProducts



