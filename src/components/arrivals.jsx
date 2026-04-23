import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'

const categories = [
  "Men's Fashion",
  "Women's Fashion",
  "Women Accessories",
  "Men Accessories",
  "Discount Deals",
]

function Arrivals () {
  const [activeCategory, setActiveCategory] = useState("Women's Fashion")

  // Filter products from the central data source based on the active collection
  const currentProducts = products.filter(p => p.collection === activeCategory)

  return (
    <section className="container mt-5 arrivals-section">
      <h1 className="font-monospace fw-bold d-flex align-items-center justify-content-center">New Arrivals</h1>
      <h6 className="text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae, corporis?
        <br />
        Id accusantium quaerat tempora quia fugiat! Necessitatibus exercitationem ex rem ea sunt.
      </h6>

      {/* Category Buttons */}
      <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn ${activeCategory === cat ? 'btn-dark' : 'btn-light'}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="row mt-5 g-4">
        {currentProducts.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4">
            <Link 
              to={`/product/${product.id}-${product.name.toLowerCase().replaceAll(" ", "-")}`} 
              className="text-decoration-none text-dark"
            >
              <div className="card shadow-sm border-0 rounded-4 h-100 p-3">
                <img 
                  src={product.images[0]} 
                  className="card-img-top rounded-3" 
                  alt={product.name} 
                />
                <div className="card-body">
                  <h5 className="fw-bold">{product.name}</h5>
                  <h6>{product.brand}</h6>
                  <p className="mt-3 text-muted">{product.reviews} Customer Reviews</p>
                  <div className="d-flex align-items-center justify-content-between mt-2">
                    <h3 className="fw-bold m-0">${product.price}</h3>
                    <h6 className="text-danger m-0">{product.badge || (product.price < 50 ? 'Limited Edition' : 'New Arrival')}</h6>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/shop">
          <button className="btn btn-dark mt-4">View More</button>
        </Link>
      </div>
    </section>
  )
}

export default Arrivals