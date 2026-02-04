import React from 'react'
import RightCard from './RightCard'
import RightCardContent from './RightCardContent'

const Rightcontent = (props) => {
  return (
    <div id='right' className='h-full flex flex-nowrap gap-5 w-2/3 p-6 overflow-x-auto rounded-4xl'>
     {props.users.map(function(elem, idx){

        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} color={elem.color} intro={elem.intro} />
     })}
    </div>
  )
}

export default Rightcontent
