import React from 'react'

const Pages = () => {
  return (
    <div>
        <div class="dropdown">
          <a class="btn btn-secondary dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">

           </a>

            <ul class="dropdown-menu">
              <li><a class="dropdown-item" href="/">Home</a></li>
              <li><a class="dropdown-item" href="/Shop">Shop</a></li>
              <li><a class="dropdown-item" href="/About">About</a></li>
              <li><a class="dropdown-item" href="/LoginPage">Login</a></li>
              <li><a class="dropdown-item" href="/Cart">Cart</a></li>
              <li><a class="dropdown-item" href="#">SignUp</a></li>
              <li><a class="dropdown-item" href="#">Another action</a></li>
              <li><a class="dropdown-item" href="#">Something else here</a></li>
           </ul>
        </div>
    </div>
  )
}

export default Pages