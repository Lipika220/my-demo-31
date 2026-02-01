
import "./Login.css";
import instagramLogo from "../assets/instagram.png";
import facebookLogo from "../assets/Facebook_logo.png";
import GoglePlayStore from "../assets/Google-Play.png";
import MicrosoftStore from "../assets/microsoft_store.png";

function Login() {
  const footerLinks = [
    "Meta", "About", "Blog", "Jobs", "Help", "API", "Privacy",
    "Terms", "Top Accounts", "Hashtags", "Locations"
  ];
    
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="insta-logo">
          <img src={instagramLogo} alt="#" className="ig-logo" />
         </div>
        <div className="input-box">
         <input type="text" placeholder="Phone number, username or email address"/>
         <input type="password" placeholder="Password" />
        </div>

        <div className="login-btn-box"> 
            <button className="login-btn" >Log in</button>
        </div>

        <div className="divider">
          <span></span>
          <p>OR</p>
          <span></span>
        </div>

        <div className="fb-login">
            <img src={facebookLogo} alt="#"></img>
          <span>Log in with Facebook</span>
        </div>

        <p className="forgot">Forgotten your password?</p>
      </div>

      <div className="signup-box">
        <p>
          Don&apos;t have an account? <span>Sign up</span>
        </p>
      </div>

      <p className="get-app">Get the app.</p>

      <div className="store">
        <img
          src={GoglePlayStore}
          alt="Google-play" className="google-play-store"
        />
        <img
          src={MicrosoftStore}
          alt="microsoft-store"
          className="microsoft-img"
        />
      </div>

      <footer className="footer">
        <div className="footer-links">
          {footerLinks.map((link, index) => (
            <a key={index} href="#"> {link}</a>
          ))}
        </div>
        <p className="footer-copyright">©2026 Instagram from Meta</p>
      </footer>
    </div>
  );
}

export default Login;
