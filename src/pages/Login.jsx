
import { Link } from 'react-router-dom'
import '../App.css'
function Login() {
  return (
    <div className="auth-page">

      <div className="auth-brand">
        <div className="auth-logo">
          <span>Intern</span>Trust
        </div>

        <div className="auth-brand-content">
          <span className="auth-label">WELCOME BACK</span>

          <h1>
            Verify smarter.
            <br />
            <span>Apply safer.</span>
          </h1>

          <p>
            Sign in to continue protecting your career
            opportunities with InternTrust.
          </p>
        </div>

        <div className="auth-brand-footer">
          <span>🛡</span>
          Your career. Your information. Your safety.
        </div>
      </div>

      <div className="auth-form-container">

        <div className="auth-form">

        <Link to="/" className="back-home">
  ← Back to home
</Link>

          <div className="mobile-auth-logo">
            <span>Intern</span>Trust
          </div>

          <span className="auth-label">SIGN IN</span>

          <h2>Welcome back</h2>

          <p className="auth-subtitle">
            Enter your details to access your account.
          </p>

          <form>

            <div className="form-group">
              <label>Email address</label>

              <input
                type="email"
                placeholder="you@example.com"
              />
            </div>

            <div className="form-group">
              <div className="password-label">
                <label>Password</label>

                <button
                  type="button"
                  className="forgot-link"
                >
                  Forgot password?
                </button>
              </div>

              <input
                type="password"
                placeholder="Enter your password"
              />
            </div>

            <div className="remember-row">
              <label>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
            </div>

            <button
              type="submit"
              className="primary-btn auth-submit"
            >
              Sign in
              <span>→</span>
            </button>

          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <button className="secondary-btn demo-btn">
            Continue as Demo
          </button>
<p className="auth-switch">
  Don't have an account?

  <Link to="/register">
    Create an account
  </Link>
</p>

        </div>

      </div>

    </div>
  )
}

export default Login