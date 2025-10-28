import truck from "../assets/truck.png";
import envelope from "../assets/envelope.png";
import headset from "../assets/headset.png";
import "./Infobar.css";

export default function Infobar() {
  return (
    <div className="infobar">
      <div className="infobar-item">
        <img src={truck} alt="Truck icon" className="infobar-icon" />
        <span className="infobar-text">FREE SHIPPING</span>
      </div>
      <div className="infobar-item">
        <img src={envelope} alt="Envelope icon" className="infobar-icon" />
        <span className="infobar-text">100% MONEY BACK</span>
      </div>
      <div className="infobar-item">
        <img src={headset} alt="Headset icon" className="infobar-icon" />
        <span className="infobar-text">SUPPORT 24/7</span>
      </div>
    </div>
  );
}
