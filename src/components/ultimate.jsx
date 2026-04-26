
import img1Logo from '/img1.png'
import img2Logo from '/img2.png'
import img3Logo from '/img3.png'
import img4Logo from '/img4.png'

function Ultimate() {
  return (
  <section className="container mx-auto d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">

  <a href="#" target="_blank" className="w-100 w-md-25 text-center">
    <img src={img2Logo} className="image" alt="img logo" />
  </a>

  <div className="mid-flex text-center">
    <a href="" target="_blank" rel="noreferrer">
      <img src={img3Logo} className="img-fluid mid-image" alt="img logo" />
    </a>

    <span className="ultimate-text d-block">ULTIMATE</span>
    <span className="sale-text d-block">SALE</span>
    <p>NEW COLLECTION</p>

    <a href="/shop">
      <button type="button" className="btn btn-dark mb-4">
        SHOP NOW
      </button>
    </a>

    <a href="" target="_blank" rel="noreferrer">
      <img src={img4Logo} className="img-fluid bottom-image" alt="img logo" />
    </a>
  </div>

  <a href="" target="_blank" rel="noreferrer" className="w-100 w-md-25 text-center">
    <img src={img1Logo} className="image" alt="img logo" />
  </a>

</section>

  )
}
export default Ultimate 