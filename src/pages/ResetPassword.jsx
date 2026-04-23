import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SignInLogo from '/signin.png';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    
    console.log("Password reset successful");
    alert("Your password has been reset successfully!");
    navigate("/"); // Route back to home page
  };

  return (
    <div className="reset-password-container">
      <style>{`
        .reset-password-container {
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
          margin-bottom: 25px;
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

        .submit-btn {
          background-color: #5E81F4;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 14px 0;
          width: 100%;
          max-width: 400px;
          font-size: 0.85rem;
          font-weight: 600;
          margin: 40px auto 0 auto;
          display: block;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 8px 16px rgba(94, 129, 244, 0.2);
        }

        .submit-btn:hover {
          background-color: #4d70e6;
          box-shadow: 0 10px 20px rgba(94, 129, 244, 0.3);
          transform: translateY(-1px);
        }

        .submit-btn:active {
          transform: scale(0.98) translateY(0);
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
          
          <h2 className="form-title">Enter Your New Password</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input 
                type="password" 
                placeholder="New Password" 
                className="custom-input" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>

            <div className="input-group">
              <input 
                type="password" 
                placeholder="Confirmation Password" 
                className="custom-input" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required 
              />
            </div>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </form>

          <div className="auth-footer">
            FASCO Terms & Conditions
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
