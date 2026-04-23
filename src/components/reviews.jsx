import React from 'react'
import img19Logo from '/image(19).png';
import img21Logo from '/image(21).png';
import rateLogo from '/stars.png';

const Reviews = () => {
  return (
    <section className='container bg-white'>
      <h3 className="font-monospace fw-bold d-flex align-items-center justify-content-center ">This Is What Our Customers Say</h3>
      <p className='d-flex align-items-center justify-content-center mt-3 mb-5'>Lorem ipsum dolor sit amet consectetur adipisicin duelit.</p>
      <div className="d-flex flex-wrap flex-row">

        <div className= 'd-flex flex-start shadow-lg border-0 rounded-2 h-100 p-2 mt-4'>
          <a href="" target="_blank" rel="noreferrer" className=''>
          <img src={img19Logo} className="img-fluid" style={{height: '130px'}} alt="img logo" />
          </a>
        </div>

        <div className='d-flex flex-center'>
          <div className="d-flex flex-lg-row gap-5 shadow-lg border-0 rounded-4 h-100 p-2">
          <a href="" target="_blank" rel="noreferrer" className='d-flex flex-start'>
           <img src={img21Logo}  className="img-fluid" style={{height: '200px'}}  alt="img logo" />
          </a>
          <div className='d-flex flex-end'>
           <div className='d-flex flex-column'>
             <p>"You won't regret it. I would like to personally thank<br/>you for your outstanding product. Absolutely<br/>wonderful"</p>
             <img src={rateLogo} className="img-fluid" style={{maxWidth: '60px'}} alt="img logo"/>
             <p>_________________</p>
             <h5>James K.</h5>
             <p>Traveler</p>
           </div>
          </div>
          </div>
        </div>

        <div className='d-flex flex-end shadow-lg border-0 rounded-2 h-100 p-2 mt-4' style={{height: '120px'}}>
          <div className='d-flex flex-column'>
             <p>i was looking for. Thank you for making it<br/>pleasant outstanding product. Absolutely<br/>wonderful"</p>
             <img src={rateLogo} className="img-fluid" style={{ maxWidth: '60px' }} alt="img logo"/>
             <h5>James K.</h5>
         </div>
        </div>

      </div>
    </section>

  
  )
}

export default Reviews