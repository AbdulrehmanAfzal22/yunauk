import React from 'react'
import Image from 'next/image';
import indicatorImg from "../../public/twelve.jpg";
import "./indicator.css";
function Indicator() {
  return (
    <>
     <Image src={indicatorImg} alt="Indicator" className='indicator-img'/>
    </>
  )
}

export default Indicator
