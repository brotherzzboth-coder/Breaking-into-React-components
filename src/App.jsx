import React from 'react'
import Section1 from './components/Section1/section1'
import Section2 from './components/Section2/section2'


const App = () => {
  const users = [
    {
      img: 'https://i.pinimg.com/1200x/59/5e/a8/595ea86d7f3becc7b143270075e40ea8.jpg',
      intro: 'Krishna rises from stardust, silence trembling before his endless power',
      tag: 'Artist',
      color: 'royalblue'
    },
    {
      img: 'https://i.pinimg.com/1200x/3f/00/1e/3f001ed8c163502a4b7e0c3345cd1322.jpg',
      intro: 'Krishna releases the Sudarshan Chakra, destiny holding its breath',
      tag: 'Designer',
      color: 'lightgreen'
    },
    {
      img: 'https://i.pinimg.com/736x/d1/49/a6/d149a619bdfdc99f73c3302c165310ba.jpg',
      intro: 'Krishna rests a hand on Arjuna, mercy outweighing fear',
      tag: 'Creator',
      color:'lightpink'
    },
    {
      img: 'https://i.pinimg.com/736x/72/f2/a0/72f2a052e4a2df88bcd546048469b28c.jpg',
      intro: 'He sits alone, thoughts louder than the room around him',
      tag: 'Dreamer',
      color: 'blue'
    },
    {
      img:'https://i.pinimg.com/736x/15/b1/c4/15b1c487eecf30e222f1052500163882.jpg',
      intro: 'He imagines her beside him, loneliness briefly forgetting itself',
      tag: 'Developer',
      color: 'gray'
    },
    {
      img:'https://i.pinimg.com/736x/85/0e/96/850e96cfd6da4d28e4143739c7f2c6bb.jpg',
      intro:'An empty chair faces the sea, believing she will come back',
      tag:'Waiter',
      color:'orange'
    },
  ]
  return (
    <div>
      <Section1 users={users} />
    </div>
  )
}

export default App
