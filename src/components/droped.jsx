import { useEffect, useState } from "react";
import "../css/dropped.css";
function Droped() {
  const [latestEpisodes, setLatestEpisodes] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  async function fetchingData() {
    try {
      setIsLoading(true);
      const data = await fetch(" https://api.tenrai.org/v1/schedules");
      const dataJson = await data.json();
      setLatestEpisodes(dataJson.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  console.log(latestEpisodes);

  useEffect(() => {
    fetchingData();
  }, []);

  return (
    <section className="dropped">
      <div className="dropped-cover">
        <div>
          <div className="dropped-collection3">
            <div>
              <p className="just-dropped">just dropped</p>
              <h2 className="latest-episodes">Latest Episodes</h2>
            </div>
            <div>
              <button className="dropped-button dropped-live">More</button>
            </div>
          </div>
        </div>
        {isLoading ? (
          <h2>Loading</h2>
        ) : latestEpisodes ? (
          latestEpisodes
            .map((value, index) => {
              return (
                <div className="dropped-lists" key={index}>
                  <div className="dropped-list">
                    <div className="dropped-colection">
                      <div className="dropped-number">{index}</div>
                      <div className="dropped-img-cover">
                        <img
                          src={value.images?.webp?.large_image_url}
                          alt={value.title_english || value.title}
                        />
                      </div>
                      <div>
                        <p className="dropped-titled">
                          {value.title_english === null
                            ? value.title_japanese
                            : value.title_english}
                        </p>
                        <div className="dropped-desc">
                          <p>{value.broadcast.string}</p>
                          <p>
                            {value.episodes === null ? "N/A" : value.episodes}
                          </p>
                          <p>{value.duration}</p>
                        </div>
                      </div>
                    </div>
                    <div className="dropped-collection2">
                      <p className="dropped-realesd">
                        {value.score === null ? "N/A" : "⭐" + value.score}
                      </p>
                      <a
                        href={value.url}
                        target="_blank"
                        className="dropped-button"
                      >
                        ▶ Play
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
            .slice(0, 8)
        ) : (
          <div className="no-internet-box">
            <div className="spaning"></div>
            <p className="noInternet">No Internet Connection</p>
          </div>
        )}
      </div>
    </section>
  );
}
export default Droped;
