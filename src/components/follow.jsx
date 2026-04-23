import React from 'react'
import img14Logo from '/img14.png'
import img15Logo from '/img15.png'
import img16Logo from '/img16.png'
import img17Logo from '/img17.png'
import img18Logo from '/img18.png'
import img19Logo from '/img19.png'
import img20Logo from '/img20.png';
const Follow = () => {
  return (
   <section className='container mt-5 mb-5' style={{ backgroundColor: "#f6efeff7" }}>
     <h1 className='font-monospace fw-bold d-flex align-items-center justify-content-center'>Follow Us On Instagram</h1>
     <p className='d-flex align-items-center justify-content-center mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit empore duis<br/> cum ipsum sequi magnam in provident ut explicabo eos duelit.</p>
     <div className="d-flex flex-wrap justify-content-between align-items-center  mt-5">
       <a href="" target="_blank" rel="noreferrer">
         <img src={img14Logo} className="img-fluid" style={{ maxWidth: '159px' }} alt="img logo" />
       </a>

       <a href="" target="_blank" rel="noreferrer" >
         <img src={img15Logo} className="img-fluid" style={{ maxWidth: '159px' }} alt="img logo" />
       </a>

       <a href="" target="_blank" rel="noreferrer">
         <img src={img16Logo} className="img-fluid" style={{ maxWidth: '159px' }} alt="img logo" />
       </a>

       <a href="" target="_blank" rel="noreferrer">
         <img src={img17Logo} className="img-fluid" style={{ maxWidth: '159px' }} alt="img logo" />
       </a>

       <a href="" target="_blank" rel="noreferrer">
         <img src={img18Logo} className="img-fluid" style={{ maxWidth: '159px' }} alt="img logo" />
       </a>

       <a href="" target="_blank" rel="noreferrer">
         <img src={img19Logo} className="img-fluid" style={{ maxWidth: '159px' }} alt="img logo" />
       </a>

       <a href="" target="_blank" rel="noreferrer">
         <img src={img20Logo} className="img-fluid mb-5" style={{ maxWidth: '159px' }} alt="img logo" />
       </a>
     </div>
    </section>
  )
}

export default Follow