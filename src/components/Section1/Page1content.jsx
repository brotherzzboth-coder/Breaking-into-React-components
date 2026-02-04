import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'

const Page1content = (props) => {
  return (
    <div className='pb-16 pt-6 px-18 flex gap-10 items-center h-[88vh]'>
      <Leftcontent />
      <Rightcontent users={props.users} />
    </div>
  )
}

export default Page1content
