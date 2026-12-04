import "../css/Navbar.css";
import { useEffect, useState } from "react";

const items = ["Browse", "Trending", "Movies", "New Season", "My List"];

function Navbar() {
  const [active, setActive] = useState("Browse");
  const [active_mobile, setActive_mobile] = useState("Browse");
  const [open, setOpen] = useState(false);
  const [searchName, setSearchName] = useState("");
  const [searchData, setSearchData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function fetchingData() {
    try {
      setIsLoading(true);
      const data = await fetch(
        `https://api.tenrai.org/v1/anime?q=${searchName}`,
      );
      const dataJson = await data.json();
      setSearchData(dataJson.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchingData();
  }, [searchName]);
  console.log(searchData);
  return (
    <>
      <nav id="navbar" className={open ? "menu-open" : ""}>
        <div className="navbar_box">
          <div className="logo_box">
            <div className="logo">A</div>
            <label htmlFor="logo" className="logo_text">
              ani<span className="highlights">me</span>x
            </label>
          </div>
          <ul className="nav_items">
            {items.map((item, index) => {
              return (
                <a
                  href="#"
                  key={index}
                  onClick={() => setActive(item)}
                  className={`nav_link ${active === item ? "active" : ""}`}
                >
                  {item}
                </a>
              );
            })}
          </ul>
          <div className="account-items">
            <div className="input_box">
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="#6b7280"
                stroke-width="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>
              <input
                type="text"
                className="search"
                placeholder="Search anime..."
                onChange={(event) => {
                  setSearchName(event.target.value);
                  console.log(searchName);
                }}
              />
              <div className="search-items-box">
                {isLoading ? (
                  <h2>Loading</h2>
                ) : searchData ? (
                  searchData.map((value, index) => (
                    <div className="search-boxs">
                      <div className="search-box">
                        <img
                          className="search-img"
                          src={value.images.webp.large_image_url}
                          alt=""
                        />

                        <div className="hero-meta search-meta">
                          <h4>
                            {value.title_english === null
                              ? value.title
                              : value.title_english}
                          </h4>
                          <div className="serach-meta-box">
                            <span className="episode">
                              Episode {value.episodes}
                            </span>
                            <span className="rating">{value.score}</span>
                          </div>
                        </div>
                        <a
                          href={value.url}
                          target="_blank"
                          className="button-primary button-search"
                        >
                          Watch Now....
                        </a>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-internet-box">
                    <div className="spaning"></div>
                    <p className="noInternet">No Internet Connection</p>
                  </div>
                )}
              </div>
            </div>
            <div className="account">M</div>
            <button
              className="hamburger"
              id="hamburger"
              onClick={() => {
                setOpen(!open);
              }}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        <div className="mobile_menu">
          {items.map((value, index) => {
            return (
              <button
                onClick={() => setActive_mobile(value)}
                className={`mobile_menu_button ${active_mobile === value ? "active_mobile" : ""}`}
                key={index}
              >
                {value}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
