import "../css/trending.css";
import img from "../assets/Demon.png";
import { useEffect, useState } from "react";

function Trending() {
  const [anime, setAnime] = useState([]);
  useEffect(() => {
    fetch("https://api.jikan.moe/v4/seasons/now")
      .then((res) => res.json())
      .then((data) => setAnime(data.data));
  }, []);
  console.log(anime);
  return (
    <>
      <section className="trending">
        <div className="trending-text">
          <div>
            <p>Trending Ainme</p>
            <h2>Top Anime</h2>
          </div>
          <div>
            <button className="view-all button-secondry">View All</button>
          </div>
        </div>
        <div className="trending-items">
          <div className="trending-cards">
            <div className="trending-overlay"></div>
            <div className="trending-img">
              <img src={img} alt="" />
            </div>
            <div className="trending-num">01</div>
            <div className="trending-bottom-items">
              <div className="trending-name">Demon Slayer</div>
              <div className="trending-score">
                <p className="trending-epsode">EPp23</p>
                <p className="trending-rating">&#9733;9.1</p>
              </div>
              <div className="trending-button">
                <button className="button-primary button-trending">
                  Watch Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Trending;
