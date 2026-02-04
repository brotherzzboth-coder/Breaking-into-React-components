import React from 'react'
import { ArrowUpRight } from 'lucide-react'


const HeroText = () => {
    return (
        <div>
            <div className='p-6 '>
                <h3 className='mb-7 leading-[1.2] text-5xl font-bold'>Prospective <br /> <span className='text-gray-600'>customer</span> <br /> Segmentation </h3>
                <p className='text-xl font-medium text-gray-600 mb-35'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur expedita voluptatem, natus sapiente autem rem pariatur at reiciendis sequi nisi!</p>
                <ArrowUpRight className='size-28' />

            </div>
        </div>
    )
}

export default HeroText
