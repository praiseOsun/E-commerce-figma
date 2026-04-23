import React from 'react'
import { FaSadCry } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <div>
        <div className="container my-5">
            <div className="row">
                <div className="col-md-5 mx-auto">
                    <div className="card shadow">
                        <div className="card-header">Page not found </div>
                    <div className="card-body">
                        <h3 className="text-center mt-4">404 <FaSadCry/> </h3>
                        <p className="text-center">The page you are looking for does not exist.</p>
                        <Link to="/" className="btn btn-outline-dark d-block mx-auto">Go to Home</Link>
                    </div>
                    <div className="card-footer">
                        <marquee behavior="scroll" direction="left" scrollamount="5">
                            <span className="text-muted">© 2024 FASCO. All rights reserved.</span>
                        </marquee>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default PageNotFound