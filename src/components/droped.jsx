import "../css/dropped.css";
import jujutsu from "../assets/jujutsu.jpg";

function Droped() {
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
              <button className="dropped-button dropped-live">Live</button>
            </div>
          </div>
        </div>
        <div className="dropped-lists">
          <div className="dropped-list">
            <div className="dropped-colection">
              <div className="dropped-number">01</div>
              <div className="dropped-img-cover">
                <img src={jujutsu} alt="" />
              </div>
              <div>
                <p className="dropped-titled">Jusjutisu Kaisen</p>
                <div className="dropped-desc">
                  <p>S2</p>
                  <p>E23</p>
                  <p>Hidden Invitory</p>
                </div>
              </div>
            </div>
            <div className="dropped-collection2">
              <p className="dropped-realesd">2 hrs ago</p>
              <button className="dropped-button">▶Play</button>
            </div>
          </div>

          <div className="dropped-list">
            <div className="dropped-colection">
              <div className="dropped-number">02</div>
              <div className="dropped-img-cover">
                <img
                  src="https://cdn.myanimelist.net/images/anime/1289/156329l.jpg"
                  alt=""
                />
              </div>
              <div>
                <p className="dropped-titled">Log Horizen</p>
                <div className="dropped-desc">
                  <p>S4</p>
                  <p>E14</p>
                  <p>Hidden Invitory</p>
                </div>
              </div>
            </div>
            <div className="dropped-collection2">
              <p className="dropped-realesd">2 hrs ago</p>
              <button className="dropped-button">▶Play</button>
            </div>
          </div>

          <div className="dropped-list">
            <div className="dropped-colection">
              <div className="dropped-number">03</div>
              <div className="dropped-img-cover">
                <img
                  src="https://cdn.myanimelist.net/images/anime/1106/157174l.jpg"
                  alt=""
                />
              </div>
              <div>
                <p className="dropped-titled">Attack On Titan</p>
                <div className="dropped-desc">
                  <p>S4</p>
                  <p>E22</p>
                  <p>Hidden Invitory</p>
                </div>
              </div>
            </div>
            <div className="dropped-collection2">
              <p className="dropped-realesd">2 hrs ago</p>
              <button className="dropped-button">▶Play</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Droped;
