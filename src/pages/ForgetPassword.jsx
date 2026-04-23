import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SignInLogo from '/signin.png';

const ForgetPassword = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Confirmation code sent");
    alert("Confirmation code has been sent to your email!");
    navigate("/confirm-code");
  };

  return (
    <div className="forget-password-container">
      <style>{`
        .forget-password-container {
          display: flex;
          min-height: 100vh;
          align-items: center;
          justify-content: center;
          background-color: #f8f9fa;
          padding: 20px;
        }

        .auth-card {
          display: flex;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 1100px;
          min-height: 600px;
        }

        .auth-image-side {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #fff;
        }

        .auth-image-side img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .auth-form-side {
          flex: 1;
          padding: 40px;
          display: flex;
          flex-direction: column;
        }

        .brand-name {
          font-family: 'Times New Roman', serif;
          font-size: 3rem;
          font-weight: 500;
          margin-bottom: 30px;
          color: #333;
        }

        .form-title {
          font-family: 'Times New Roman', serif;
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 30px;
        }

        .input-group-row {
          display: flex;
          gap: 20px;
          margin-bottom: 20px;
        }

        .custom-input {
          flex: 1;
          border: none;
          border-bottom: 1px solid #ccc;
          padding: 10px 0;
          font-size: 0.9rem;
          outline: none;
          transition: border-bottom-color 0.3s;
        }

        .custom-input:focus {
          border-bottom: 1px solid #000;
        }

        .custom-input::placeholder {
          color: #aaa;
        }

        .send-code-btn {
          background-color: #000;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 12px 0;
          width: 90%;
          max-width: 400px;
          font-size: 0.8rem;
          font-weight: 600;
          margin: 30px auto 0 auto;
          display: block;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        .send-code-btn:hover {
          background-color: #222;
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
          transform: translateY(-1px);
        }

        .send-code-btn:active {
          transform: scale(0.98) translateY(0);
        }

        .login-link-container {
          text-align: center;
          margin-top: 20px;
          font-size: 0.85rem;
          color: #666;
        }

        .login-link {
          color: #007bff;
          text-decoration: none;
        }

        .auth-footer {
          margin-top: auto;
          text-align: right;
          font-size: 0.75rem;
          color: #333;
        }

        @media (max-width: 991px) {
          .auth-card {
            flex-direction: column;
            max-width: 500px;
          }
          .auth-image-side {
            display: none;
          }
          .auth-form-side {
            padding: 30px;
          }
        }
      `}</style>

      <div className="auth-card">
        {/* Left Side: Image */}
        <div className="auth-image-side">
          <img src={SignInLogo} alt="FASCO Auth" />
        </div>

        {/* Right Side: Form */}
        <div className="auth-form-side">
          <h1 className="brand-name">FASCO</h1>
          
          <h2 className="form-title">Forget Password</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-group-row">
              <input 
                type="text" 
                placeholder="First Name" 
                className="custom-input" 
                required 
              />
              <input 
                type="text" 
                placeholder="Last Name" 
                className="custom-input" 
                required 
              />
            </div>

            <div className="input-group-row">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="custom-input" 
                required 
              />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                className="custom-input" 
                required 
              />
            </div>

            <button type="submit" className="send-code-btn">
              Send Confirmation Code
            </button>
          </form>

          <div className="login-link-container">
            Already have an account? <Link to="/LoginPage" className="login-link">Login</Link>
          </div>

          <div className="auth-footer">
            FASCO Terms & Conditions
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
