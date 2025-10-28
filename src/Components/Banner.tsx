import bannerImg from "../Assets/banner-image.png";
import "./Banner.css";

export default function Banner() {
  return (
    <div className="banner">
      <img src={bannerImg} alt="Banner Image" className="banner-image" />
      <div className="banner-text">
        <h5>HOT DEALS THIS WEEK</h5>
        <h1>
          SALE UP 50% <br /> MODERN FURNITURE
        </h1>
        <button>VIEW NOW</button>
      </div>
    </div>
  );
}
