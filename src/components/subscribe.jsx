import React from 'react'
import subLogo1 from '/image 2.png';
import subLogo2 from '/image 3.png';

const Subscribe = () => {
  return (
    <section className='container mt-5 mb-5 flex-wrap'>
        <div className='d-flex flex-row align-items-center justify-content-center'>
            <div className='d-flex flex-start'>
                <a href='' target="_blank" rel="noreferrer" className=''>
                    <img src= {subLogo1} className='img-fluid' style= {{height:'450px'}} alt='subscribe logo' />
                </a>
            </div>

            <div className='d-flex flex-middle flex-column'>
                <div className='shadow-lg border-2 rounded-2 h-100 p-2 m-1'>
                    <h1 className='font-monospace fw-bold d-flex align-items-center justify-content-center'>Subscribe To Our Newsletter</h1>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit cum ita que op delec cum ita <br/> unde ratione cum ita que op tio hic delec tus icumque  consec.    </p>
                    <p className='mt-3'>michael@ymail.com</p>
                </div>
                <div className='mt-4 d-flex justify-content-md-center'>
                  <a href=''><button className='btn btn-dark'>Subscribe Now</button></a>
                </div>
            </div>

            <div className='flex flex-end'>
                 <a href='' target="_blank" rel="noreferrer" className=''>
                    <img src= {subLogo2} className='img-fluid' style= {{height:'450px'}} alt='subscribe logo'/>
                 </a>
            </div>
        </div>
    </section>
  )
}

export default Subscribe