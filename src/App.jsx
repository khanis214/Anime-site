import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Trending from "./components/trending";
import Genrens from "./components/genres.jsx";
import Droped from "./components/droped.jsx";
import Footer from "./components/footer.jsx";
import "./index.css";
import { BrowserRouter } from "react-router";

function App() {
  return (
    <BrowserRouter basename="/Anime-site">
      <Navbar />
      <Hero />
      <Trending />
      <Genrens />
      <Droped />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
