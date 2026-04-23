import React from 'react'
import SignInLogo from '/signin.png'
import { FcGoogle } from "react-icons/fc";
import { SiGmail } from "react-icons/si";



const SignUpPage = () => {
  return (
    <section className="container py-4">
      {/* Inline CSS INSIDE the component */}
      <style>
        {`
          // @media (max-height: 650px) {
          //   .hide-on-short {
          //     display: none !important;
          //   }
          // }
        `}
      </style>
    
      <div className="d-flex justify-content-center">
        <div
          className="shadow-lg rounded-4 bg-white p-3 p-md-4"
          style={{ maxWidth: "1100px", width: "100%" }}
        >
          {/* FLEX LAYOUT */}
          <div className="d-flex flex-column flex-lg-row gap-4">
    
            {/* IMAGE (hidden only on SHORT screens) */}
            <div className="hide-on-short d-flex justify-content-center align-items-center flex-fill">
              <img
                src={SignInLogo}
                alt="img logo"
                className="img-fluid"
                style={{
                  maxHeight: "500px",
                  width: "100%",
                  objectFit: "contain"
                }}
              />
            </div>
    
            {/* FORM */}
            <form className="d-flex flex-column flex-fill">
    
              <a href="#" className="navbar-brand fs-1 mb-2">
                FASCO
              </a>
    
              <p className="fw-bold">Create Account</p>
    
              {/* BUTTONS SIDE BY SIDE */}
              <div className="d-flex flex-row flex-wrap gap-3 mt-3">
                <button
                  type="button"
                  className="btn btn-outline-dark d-flex align-items-center gap-2 flex-fill"
                >
                  <FcGoogle size={20} />
                  Sign up with Google
                </button>
    
                <button
                  type="button"
                  className="btn btn-outline-dark d-flex align-items-center gap-2 flex-fill"
                >
                  <SiGmail size={20} color="#EA4335" />
                  Sign up with Email
                </button>
              </div>
    
              <div className="text-center my-4">— OR —</div>

              <div className='d-flex flex-row gap-3'>
                   <div className=''>
                     <input type="name"
                     className="form-control border-0 border-bottom rounded-0 shadow-none"
                     placeholder="First Name"></input>
                   </div>

                   <div>
                     <input type="name"
                     className="form-control border-0 border-bottom rounded-0 shadow-none"
                     placeholder="Last Name"></input>
                   </div>
              </div>

              <div className='d-flex flex-row gap-3'>
                   <div className=''>
                     <input type="email"
                     className="form-control border-0 border-bottom rounded-0 shadow-none"
                     placeholder="Email Address"></input>
                   </div>

                   <div>
                     <input type="phone"
                     className="form-control border-0 border-bottom rounded-0 shadow-none"
                     placeholder="Phone Number"></input>
                   </div>
              </div>

              <div className='d-flex flex-row gap-3'>
                   <div className=''>
                     <input type="password"
                     className="form-control border-0 border-bottom rounded-0 shadow-none"
                     placeholder="Password"></input>
                   </div>

                   <div>
                     <input type="password"
                     className="form-control border-0 border-bottom rounded-0 shadow-none"
                     placeholder="Confirm Password"></input>
                   </div>
              </div>
    
              <button className="btn btn-dark mt-4">
                Create Account
              </button>
    
              <p className="mt-3 d-flex justify-content-center gap-1">
                Already have an account?{" "}
                <a href="/LoginPage" className="text-decoration-none">
                  Sign In
                </a>
              </p>
              <p className='mt-5 d-flex justify-content-end'>FASCO Terms & Conditions</p>
    
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignUpPage