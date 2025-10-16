import React from 'react'
import Contact from '../contact/Contact'

const Hero = () => {
  let str = "imaralieva"
  return (
    <div>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI-SaYWlXmVicHWYEEpRgrmFir507tWQk3pA&s" alt="" />
    <Contact main={str}/>
    </div>
  )
}

export default Hero