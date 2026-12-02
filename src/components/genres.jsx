import { useEffect, useState } from "react";
import "../css/genres.css";
import { Container } from "react-bootstrap";

function Genrens() {
  // const genres = [
  //   "Action",
  //   412,
  //   "Romance",
  //   290,
  //   "Isekai",
  //   254,
  //   "Horror",
  //   187,
  //   "Sci-Fi",
  //   231,
  //   "Comedy",
  //   445,
  //   "Mystery",
  //   163,
  //   "Sports",
  //   123,
  // ];

  const [genre, setGenre] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function fetchingGenre() {
    try {
      setIsLoading(true);
      const data = await fetch("https://api.tenrai.org/v1/genres/anime");
      const dataJson = await data.json();
      setGenre(dataJson.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchingGenre();
  }, []);
  console.log(genre);

  return (
    <section className="genres">
      <div className="geners-text">
        <p className="discover">discover</p>
        <h4 className="discover-desc">Browse by genre</h4>
      </div>
      <div className="geners-items">
        {isLoading ? (
          <h2>Loading</h2>
        ) : (
          genre &&
          genre.map((value, index) => {
            if (index % 2 === 0) {
              return (
                <a
                  className="genres-box"
                  target="_blank"
                  key={index}
                  href={value.url}
                >
                  <div>
                    <div>
                      <h2 className=" demo">{value.mal_id}</h2>
                    </div>
                    <p className="genres-labal">{value.name}</p>
                    <p className="geners-count">{value.count} Files</p>
                  </div>
                </a>
              );
            }
          })
        )}
      </div>
    </section>
  );
}

export default Genrens;
