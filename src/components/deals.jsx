import { useState, useEffect } from 'react'
import img5Logo from '/img5.png'
import img6Logo from '/img6.png'
import img7Logo from '/img7.png'

const INITIAL_SECONDS = 2 * 86400 + 6 * 3600 + 5 * 60 + 30 // 2d 6h 5m 30s

function Deals() {
    const [timeLeft, setTimeLeft] = useState(INITIAL_SECONDS)

    useEffect(() => {
      const timer = setInterval(() => {
        setTimeLeft((prev) => (prev <= 1 ? INITIAL_SECONDS : prev - 1))
      }, 1000)
      return () => clearInterval(timer)
    }, [])

    const days   = String(Math.floor(timeLeft / 86400)).padStart(2, '0')
    const hours  = String(Math.floor((timeLeft % 86400) / 3600)).padStart(2, '0')
    const mins   = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0')
    const secs   = String(timeLeft % 60).padStart(2, '0')

    const countdown = [
      { value: days,  label: "Days" },
      { value: hours, label: "Hr" },
      { value: mins,  label: "Mins" },
      { value: secs,  label: "Sec" },
    ]

    return (

<section className="container mt-5">
  <div className="row align-items-center">

    {/* Text Content */}
    <div className="col-lg-5 col-md-12 text-center text-lg-start mb-4">
      <h1 className="font-monospace fw-bold">Deals Of The Month</h1>

      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
        Id accusantium quaerat tempora quia fugiat! Necessitatibus 
        exercitationem ex rem ea sunt.
      </p>

      <a href="#">
        <button type="button" className="btn btn-dark mb-3">
          Buy Now
        </button>
      </a>

      <h6 className="fw-semibold">Hurry, Before It's Too Late!</h6>

      {/* Countdown */}
      <div className="d-flex justify-content-center justify-content-lg-start gap-3 flex-wrap mt-3">
        {countdown.map((time, index) => (
          <div key={index} className="text-center">
            <button className="btn btn-light fw-bold">{time.value}</button>
            <p className="mb-0">{time.label}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Images */}

  <div className="col-lg-7 col-md-12">
  <div className="row g-3 justify-content-center align-items-stretch">

    <div className="col-12 col-md-4">
      <div className="card border-0 h-100">
        <img src={img5Logo} className="deal-img" alt="" />
      </div>
    </div>

    <div className="col-12 col-md-4">
      <div className="card border-0">
        <img src={img6Logo} className="deal-img" alt="" />
      </div>
    </div>

    <div className="col-12 col-md-4">
      <div className="card border-0 h-100">
        <img src={img7Logo} className="deal-img third-img" alt="" />
      </div>
    </div>

  </div>
  </div>
</div>
</section>

    )
}
export default Deals