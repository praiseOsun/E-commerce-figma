import React from 'react';
import img1Logo from '/flat1.png';

const FlatCap = () => {
  return (
    <section className="container flatcap-section mt-4 mx-auto p-0">
      <style>{`
        .flatcap-section {
          display: flex;
          background-color: #fff;
          overflow: hidden;
          position: relative;
          font-family: 'Inter', sans-serif;
          height: 280px;
          border-radius: 0px;
        }

        .left-panel {
          flex: 1;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          background-color: #fff;
          position: relative;
          z-index: 1;
          margin-right: -12%;
        }

        .image-wrapper {
          max-width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
        }

        .model-img {
          display: block;
          width: 100%;
          height: 100%;
          max-width: 650px;
          object-fit: contain;
        }

        .right-panel {
          flex: 1;
          height: 100%;
          background-color: #efefef;
          clip-path: polygon(18% 0, 100% 0, 100% 100%, 0% 100%);
          padding: 0 4% 0 12%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          z-index: 2;
        }

        .right-panel::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: #000;
          clip-path: polygon(18% 0, 18.3% 0, 0.3% 100%, 0% 100%);
          pointer-events: none;
          z-index: 10;
        }

        .collection-subtitle { 
          font-size: 14px; 
          color: #888; 
          margin-bottom: 8px; 
          font-weight: 400; 
          text-transform: capitalize;
        }

        .product-title { 
          font-family: 'Times New Roman', serif; 
          font-size: 26px;
          font-weight: 600; 
          margin-bottom: 5px;
          color: #333; 
          letter-spacing: -1px; 
          line-height: 1.1;
        }

        .description-toggle { 
          text-decoration: underline; 
          font-size: 10px;
          font-weight: bold; 
          margin-bottom: 5px; 
          cursor: pointer; 
          color: #333; 
        }

        .product-description { 
          font-size: 11px;
          color: #666; 
          line-height: 1.3; 
          margin-bottom: 5px; 
          max-width: 450px; 
        }

        .product-action-area {
          border-top: 1px solid #ccc;
          padding-top: 5px;
          margin-bottom: 5px; 
        }

        .size-selector { 
          display: flex; 
          align-items: center; 
          gap: 10px; 
          margin-bottom: 5px; 
        }

        .size-label { 
          font-size: 11px; 
          color: #666; 
        }

        .size-btn { 
          background: #000; 
          color: #fff; 
          border: none; 
          padding: 4px 10px;
          border-radius: 20px; 
          font-size: 11px; 
          font-weight: bold; 
          cursor: pointer; 
        }

        .product-price { 
          font-size: 20px;
          font-weight: 500; 
          margin-bottom: 8px; 
          color: #000; 
        }

        .product-price span { 
          font-size: 12px; 
          vertical-align: super; 
          font-weight: 400; 
        }

        .buy-now-btn {
          background-color: #000;
          color: #fff;
          border: none;
          border-radius: 30px; 
          padding: 8px 30px;
          font-size: 12px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
          width: fit-content;
        }

        .buy-now-btn:hover {
          transform: translateY(-2px);
          background-color: #1a1a1a;
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
        }

        @media (max-width: 1100px) {
          .product-title { font-size: 44px; }
          .right-panel { padding-right: 5%; }
        }

        @media (max-width: 900px) {
          .flatcap-section { 
            flex-direction: column; 
            height: auto;
          }
          .right-panel { 
            height: auto;
            clip-path: none; 
            padding: 60px 40px; 
            text-align: center;
            align-items: center;
          }
          .left-panel { 
            height: auto;
            justify-content: center; 
            margin-right: 0;
          }
          .product-description { max-width: 100%; }
        }
      `}</style>

      {/* Left Panel: The image already contains the model, hotspots, and background shapes */}
      <div className="left-panel">
        <div className="image-wrapper">
          <img src={img1Logo} className="model-img" alt="Peaky Blinders Lookbook" />
        </div>
      </div>

      {/* Right Panel: Product Content with slanted background */}
      <div className="right-panel">
        <h6 className="collection-subtitle">Women Collection</h6>
        <h1 className="product-title">Peaky Blinders</h1>
        
        <p className="description-toggle">DESCRIPTION</p>
        
        <p className="product-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque 
          duis ultrices sollicitudin. Lorem ipsum dolor sit amet, consectetur 
          adipiscing elit. Scelerisque duis.
        </p>

        <div className="product-action-area">
          <div className="size-selector">
            <span className="size-label">Size:</span>
            <button className="size-btn">M</button>
          </div>

          <h2 className="product-price">$100<span>.00</span></h2>
        </div>

        <a href="/shop">
          <button type="button" className="buy-now-btn">
            Buy Now
          </button>
        </a>
      </div>
    </section>
  );
};

export default FlatCap;