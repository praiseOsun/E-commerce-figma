import logo1 from '/logo1.png'
import logo2 from '/logo2.png'
import logo3 from '/logo3.png'
import logo4 from '/logo4.png'
import logo5 from '/logo5.png'

function Logos() {
    return(

<section className="container mt-5">
  <div className="d-flex flex-wrap justify-content-center align-items-center gap-4">

    <a href=""><img src={logo1} className="logo-img" alt="logo" /></a>
    <a href=""><img src={logo2} className="logo-img" alt="logo" /></a>
    <a href=""><img src={logo3} className="logo-img" alt="logo" /></a>
    <a href=""><img src={logo4} className="logo-img" alt="logo" /></a>
    <a href=""><img src={logo5} className="logo-img" alt="logo" /></a>

  </div>
</section>
    )
}
export default Logos

       