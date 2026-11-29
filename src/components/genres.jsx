import "../css/genres.css";

function Genrens() {
  const genres = [
    "Action",
    412,
    "Romance",
    290,
    "Isekai",
    254,
    "Horror",
    187,
    "Sci-Fi",
    231,
    "Comedy",
    445,
    "Mystery",
    163,
    "Sports",
    123,
  ];

  return (
    <section className="genres">
      <div className="geners-text">
        <p className="discover">discover</p>
        <h4 className="discover-desc">Browse by genre</h4>
      </div>
      <div className="geners-items">
        {genres.map((genre, index) => {
          if (index % 2 === 0) {
            return (
              <div key={genre}>
                <div>
                  <div>
                    <h2 className="demo">Logo</h2>
                  </div>
                  <p className="genres-labal">{genre}</p>
                  <p className="geners-count">{genres[index + 1]} Files</p>
                </div>
              </div>
            );
          }

          return null;
        })}
        {/* 
        <div>
          <div>
            <p className="genres-labal">Isekai</p>
            <p className="geners-count"></p>
          </div>
        </div>
        <div>
          <div>
            <p className="genres-labal">Horror</p>
            <p className="geners-count"></p>
          </div>
        </div>
        <div>
          <div>
            <p className="genres-labal">Sci-Fi</p>
            <p className="geners-count"></p>
          </div>
        </div>
        <div>
          <div>
            <p className="genres-labal">Comedy</p>
            <p className="geners-count"></p>
          </div>
        </div>
        <div>
          <div>
            <p className="genres-labal">Mystery</p>
            <p className="geners-count"></p>
          </div>
        </div>
        <div>
          <div>
            <p className="genres-labal">Sports</p>
            <p className="geners-count"></p>
          </div>
        </div> */}
      </div>
    </section>
  );
}

export default Genrens;
