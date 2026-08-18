import { type FC, useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { api } from "../services/api";
import "../styling/sign-in.css";

const SignIn: FC<{ onSignUpClick?: () => void; onHomeClick?: () => void }> = ({ onSignUpClick, onHomeClick }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

const handleSignIn = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    console.log("Attempting login with:", { email, password });
    
    const res = await api.login({ email, password });
    
    console.log("Login response:", res);

    if (res.error) {
      alert("Error: " + res.error);
      setIsLoading(false);
      return;
    }

    if (!res.data || !res.data.token) {
      alert("No token received. Response: " + JSON.stringify(res));
      setIsLoading(false);
      return;
    }

    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));
    window.location.href = '/';
  } catch (err: any) {
    console.error("Login error:", err);
    alert('Login failed: ' + (err.message || 'Network error'));
    setIsLoading(false);
  }
};

  return (
    <div className="sign-in-container">
      <div className="sign-in-background">
        <div className="gradient-circle gradient-1"></div>
        <div className="gradient-circle gradient-2"></div>
        <div className="gradient-circle gradient-3"></div>
      </div>

      <div className="sign-in-wrapper">
        <div className="sign-in-card">
          <button type="button" className="home-link" onClick={() => onHomeClick?.()}>Home</button>
          <div className="sign-in-header">
            {/* <div className="sign-in-icon">✨</div> */}
            <h1 className="sign-in-title">Welcome Back</h1>
            <p className="sign-in-subtitle">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSignIn} className="sign-in-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="toggle-password"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-footer">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`sign-in-button ${isLoading ? "loading" : ""}`}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <div className="social-buttons">
            <button className="social-button google">
              <span>Google</span>
            </button>
            <button className="social-button github">
              <span>GitHub</span>
            </button>
          </div>

          <div className="sign-up-link">
            Don't have an account?{" "}
            <a href="#" onClick={(e) => { e.preventDefault(); onSignUpClick?.(); }} className="link">
              Sign up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
