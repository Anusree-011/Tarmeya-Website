import React from 'react'
import HomeImg from '../assets/images/profile.png'
import Products from './products'
import Order from './order'
import AddProduct from './AddProduct'

const Home = () => {
    return (
        <div className='relative w-full min-h-screen'>
            {/* Full Screen Image with subtle overlay */}
            <div className='relative w-full h-screen'>
                <img src={HomeImg} alt="Tarmeya Jewelry Collection" className='w-full h-full object-cover' />
                <div className='absolute inset-0 bg-black/20'></div>

                <div className='absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4'>
                    <h2 className='text-sm tracking-[0.5em] font-medium mb-4 uppercase animate-fade-in'>Timeless Elegance</h2>
                    <h3 className='text-5xl md:text-7xl font-serif mb-8 max-w-3xl leading-tight'>Exquisite Collections for Your Moments</h3>
                    <button className='px-10 py-4 bg-white text-gold-950 text-xs tracking-[0.2em] font-bold uppercase transition-all duration-300 hover:bg-gold-950 hover:text-white'>
                        Explore Now
                    </button>
                </div>
            </div>

            <Products />
            <Order />
            <AddProduct />
        </div>
    )
}

export default Home