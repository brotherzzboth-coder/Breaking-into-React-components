import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    return (
        <div className='h-full w-80 rounded-4xl overflow-hidden relative shrink-0'>
            <img className='h-full w-full object-cover' src={props.img} alt="Krishna" />
            <RightCardContent id={props.id} tag={props.tag} color={props.color} intro={props.intro} />
        </div>
    )
}

export default RightCard
