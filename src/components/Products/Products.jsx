import React from 'react'
import img1 from '../../assets/women/women.png'
import img2 from '../../assets/women/women2.jpg'
import img3 from '../../assets/women/women3.jpg'
import img4 from '../../assets/women/women4.jpg'
import { FaStar } from 'react-icons/fa6'

const  ProductData=[
    {
        id:1,
        img:img1,
        title:"Women Ethnic",
        rating:5.0,
        color:"white",
    },
    {
        id:2,
        img:img2,
        title:"Googles",
        rating:4.7,
        color:"brown",
    },
    {
        id:3,
        img:img3,
        title:"Women western",
        rating:4.5,
        color:"Red",
    },
    {
        id:4,
        img:img4,
        title:"Printed T-shirt",
        rating:4.4,
        color:"yellow"
    },
    {
        id:5,
        img:img2,
        title:"Fashin T-Shirt",
        rating:4.5,
        color:"pink",
    },
];



function Products() {
  return (
    <div className='mt-14 mb-12'>
      <div className='container'>
        {/* Header section */}
        <div className='text-center mb-10 max-w-[600px] mx-auto'>
            <p className='text-sm text-primary'>
                Top Selling Products
            </p>
            <h1 className='text-3xl font-bold'>Products</h1>
            <p className='text-xs text-gray-400'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum,t dolorem quos, veritatis a quis, quidem adipisci magnam. Aure totam doloribus.</p>
        </div>
        {/* Body section*/}
        <div >
            <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center  gap-5 '>
                {/* card section */}
                {ProductData.map((data)=>(
                    <div className='space-y-3' key={data.id}>
                        <img alt='' className='h-[220px] w-[200px] object-cover rounded-md  ' src={data.img}/>
                    <div>
                        <h3 className='font-semibold'>{data.title}</h3>
                        <p className='text-sm text-gray-600'>{data.color}</p>
                        <div className='flex gap-1 items-center'>
                            <FaStar className='text-yellow-500'/>
                            <span>{data.rating} </span>
                        </div>
                    </div>
                    </div>
                ))}
                {/* view all button */}
                <div className='flex justify-center'>
                    <button className='text-center mt-10 cursor-pointer bg-primary text-white py-1 px-5 rounded-lg   '> View all button</button>
                </div>


            </div>
        </div>
      </div>
    </div>
  )
}

export default Products
