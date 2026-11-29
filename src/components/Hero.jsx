import "../css/Hero.css";
import img from "../assets/Demon.png";

function Hero() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-bg"
          src={img}
          // src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1400&h=800&fit=crop"
          alt="Demon slayer"
        />

        <div className="hero-overlay-side"></div>
        <div className="hero-overlay-bottom"></div>

        <div className="hero-content">
          <span className="badge">鬼滅の刃</span>

          <h1 className="hero-title">
            Demon Slayer: <br />
            Kimetsu no Yaiba
          </h1>

          <div className="hero-meta">
            <span className="rating">★ 9.4</span>
            <span className="episode">Season 4 · Episode 8</span>
            <span className="tag">Action</span>
            <span className="tag">Dark Fantasy</span>
            <span className="tag">Supernatural</span>
          </div>

          <p className="hero-desc">
            Tanjiro Kamado sets out on a perilous journey to cure his sister
            Nezuko, who has been transformed into a demon, while hunting down
            the demon who slaughtered his family.
          </p>

          <div className="hero-buttons">
            <button className="button-primary">▶ Watch Now</button>
            <button className="button-secondry">+ Add to List</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
