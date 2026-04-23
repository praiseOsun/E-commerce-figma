import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SignInLogo from '/signin.png';

const ConfirmCode = () => {
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const handleRecoverAccount = (e) => {
    e.preventDefault();
    if (code.trim() === "") {
      alert("Please enter the confirmation code.");
      return;
    }
    console.log("Account recovery initiated with code:", code);
    alert("Account recovery process started!");
    navigate("/reset-password");
  };

  const handleResendCode = (e) => {
    e.preventDefault();
    console.log("Resending confirmation code...");
    alert("A new confirmation code has been generated and sent to your email!");
  };

  return (
    <div className="confirm-code-container">
      <style>{`
        .confirm-code-container {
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
          padding: 60px 40px;
          display: flex;
          flex-direction: column;
        }

        .brand-name {
          font-family: 'Times New Roman', serif;
          font-size: 3rem;
          font-weight: 500;
          margin-bottom: 50px;
          color: #333;
        }

        .form-title {
          font-family: 'Times New Roman', serif;
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 40px;
        }

        .input-group {
          margin-bottom: 30px;
        }

        .custom-input {
          width: 100%;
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

        .recover-btn {
          background-color: #000;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 12px 0;
          width: 100%;
          max-width: 400px;
          font-size: 0.85rem;
          font-weight: 600;
          margin: 30px auto 0 auto;
          display: block;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        .recover-btn:hover {
          background-color: #222;
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
          transform: translateY(-1px);
        }

        .recover-btn:active {
          transform: scale(0.98) translateY(0);
        }

        .resend-link-container {
          text-align: center;
          margin-top: 30px;
          font-size: 0.85rem;
          color: #666;
        }

        .resend-link {
          color: #007bff;
          text-decoration: none;
          font-weight: 600;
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
            padding: 40px 30px;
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
          
          <h2 className="form-title">Enter The Confirmation Code</h2>

          <form onSubmit={handleRecoverAccount}>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Confirmation Code" 
                className="custom-input" 
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required 
              />
            </div>

            <button type="submit" className="recover-btn">
              Recover Account
            </button>
          </form>

          <div className="resend-link-container">
            Didn't receive Confirmation Code? <a href="#" onClick={handleResendCode} className="resend-link">Resend Now</a>
          </div>

          <div className="auth-footer">
            FASCO Terms & Conditions
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmCode;
