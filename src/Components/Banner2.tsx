import "./Banner2.css";
import bedsheetsImage from "../Assets/bedsheets.png";

export default function Banner2() {
  return (
    <div className="banner2">
      <img src={bedsheetsImage} alt="Banner Image" className="banner2-image" />
      <div className="banner2-text">
        <h2>BEDSHEET SETS</h2>
        <h2>
          $50.00
          <span>
            <s>$220.00</s>
          </span>
        </h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </p>
        <button className="banner2-button">VIEW DETAILS</button>
      </div>
    </div>
  );
}
