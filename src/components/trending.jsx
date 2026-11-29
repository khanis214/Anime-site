import "../css/trending.css";
import img from "../assets/Demon.png";
import { useEffect, useState } from "react";

function Trending() {
  const [anime, setAnime] = useState([]);
  useEffect(() => {
    fetch("https://api.tenrai.org/v1/top/anime")
      // fetch("https://api.jikan.moe/v4/seasons/now")
      .then((res) => res.json())
      .then((data) => setAnime(data.data));
  }, []);
  console.log(anime);
  if (anime.length === 0) {
    return (
      <>
        <div className="no-internet-box">
          <div className="spaning"></div>
          <p className="noInternet">No Internet Connection</p>
        </div>
      </>
    );
  }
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
          {anime &&
            anime.map((value, index) => {
              return (
                <div className="trending-cards">
                  <div className="trending-overlay"></div>
                  <div className="trending-img">
                    <img src={value.images.jpg.large_image_url} alt="" />
                  </div>
                  <div className="trending-gneres">{value.genres[0].name}</div>
                  <div className="trending-num">{index + 1}</div>
                  <div className="trending-bottom-items">
                    <div className="trending-name">{value.title_english}</div>
                    <div className="trending-score">
                      <p className="trending-epsode">Ep{value.episodes}</p>
                      <p className="trending-rating">&#9733;{value.score}</p>
                    </div>
                    <div className="trending-button">
                      {value?.trailer?.url && (
                        <a
                          href={value.trailer.url}
                          className="button-primary button-trending"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Watch Now
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </section>
    </>
  );
}

export default Trending;
