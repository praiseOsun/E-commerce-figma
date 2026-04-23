import React from 'react'

const Footer = () => {
  return (
  <footer class="container-fluid bg-body-tertiary p-3">
   <div class="d-flex flex-column flex-md-row justify-content-between align-items-center">

    
    <div class="mb-3 mb-md-0">
      <a href="#" class="navbar-brand fs-1">FASCO</a>
    </div>

    <div class="d-flex justify-content-center w-100">
      <ul class="d-flex flex-column flex-md-row list-unstyled gap-3 m-0">
        <li><a href="/Home" class="text-decoration-none">Home</a></li>
        <li><a href="/Shop" class="text-decoration-none">Shop</a></li>
        <li><a href="#" class="text-decoration-none dark">Products</a></li>

        <li class="dropdown">
         <a class="dropdown-toggle text-decoration-none" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Pages</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="/">Home</a></li>
            <li><a class="dropdown-item" href="/Shop">Shop</a></li>
            <li><a class="dropdown-item" href="/About">About</a></li>
            <li><a class="dropdown-item" href="/LoginPage">Login</a></li>
            <li><a class="dropdown-item" href="/Cart">Cart</a></li>
            <li><a class="dropdown-item" href="#">SignUp</a></li>
          </ul>
        </li>

      </ul>
    </div>

  </div>
</footer>

  )
}

export default Footer