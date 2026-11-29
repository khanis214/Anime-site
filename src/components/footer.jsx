import "../css/footer.css";

function Footer() {
  return (
    <>
      <section className="footer">
        <div className="footer-cover">
          <div className="footer-logo">
            <div className="logo_box">
              <div className="logo">A</div>
              <label htmlFor="logo" className="logo_text">
                ani<span className="highlights">me</span>x
              </label>
            </div>
            <div>
              <p className="footer-desc">
                Your ultimate destinatino for anime streaming. Thousands of
                titles, new episodes daily.
              </p>
            </div>
          </div>
        </div>

        <div className="footer-items">
          <ul>
            <li className="footer-title">Browse</li>
            <li>Action</li>
            <li>Romance</li>
            <li>Isekai</li>
            <li>Sci-Fi</li>
            <li>Horror</li>
          </ul>
        </div>
        <div className="footer-items">
          <ul>
            <li className="footer-title">Company</li>
            <li>About</li>
            <li>Blog</li>
            <li>Press</li>
          </ul>
        </div>
        <div className="footer-items">
          <ul>
            <li className="footer-title">Support</li>
            <li>Help Center</li>
            <li>Contract</li>
            <li>Privacy</li>
            <li>Terms</li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default Footer;
