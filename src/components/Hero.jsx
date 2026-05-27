import React from 'react'
import swiggy from '/swiggy.webp'
import zomato from '/zomato.webp'
import kfc_png from '/kfc_png.webp'
const Hero = () => {
  return (
    <>
    <div className="hero">
    <div className="left">
      <span className="title">TASTE THE BEST KFC CHICKEN.</span>
      <p>KFC's chicken is a staple in the fast-food industry, known for its finger-lickin' good flavor. The secret recipe, which includes a blend of 11 herbs and spices, has been a key factor in KFC's success. The original recipe remains a closely guarded secret, but it is known to include a combination of spices that give the chicken its unique taste. KFC's chicken is served in a distinctive cardboard bucket, which has become a symbol of the brand. The bucket was first introduced by franchisee Pete Harman in 1957 and has since become an iconic part of KFC's identity. 
KFC's menu has expanded over the years to include a variety of offerings, including chicken sandwiches, wraps, salads, and sides such as mashed potatoes, coleslaw, and biscuits. The chain's commitment to quality ingredients and freshly prepared chicken by hand continues to be a hallmark of KFC's brand. 
</p>
<div className="btns">
  <button className="btn2">ORDER NOW</button>
  <button className="btn3">KFC CHICKEN</button>
</div>
<div className="social">
  <span>Also Available On</span>
  <div className="imgs">
   <img src={swiggy} alt=''/>
   <img src={zomato} alt=''/>
   </div>
</div>

    </div>
    <div className="right">
      <img src={kfc_png} alt=""/>
    </div>
    </div>
    </>
  )
}

export default Hero;