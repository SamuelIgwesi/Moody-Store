import chairImg from "../Assets/chair.png";
import vaseImg from "../Assets/vase.png";
import towel from "../Assets/towel.png";
import glassbox from "../Assets/glassbox.png";
import largeglassbox from "../Assets/L-glassbox.png";
import ceramicplate from "../Assets/ceramic-plate.png";
import placemat from "../Assets/placemat.png";
import metalbasket from "../Assets/metal-basket.png";
import stars from "../Assets/star-ratings.png";
import "./ProductGrid.css";

export default function ProductGrid() {
  const topProducts = [
    { id: 1, image: chairImg, name: "INY VINTAGE CHAIR" },
    { id: 2, image: vaseImg, name: "LARGE TERRACOTTA VASE" },
  ];

  const bottomProducts = [
    {
      id: 3,
      image: towel,
      name: "DECOR",
      hasOverlay: true,
      overlayTitle: "DECOR",
      overlayText:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    { id: 4, image: towel, name: "LINEN BEACH TOWEL", price: "30$" },
    { id: 5, image: glassbox, name: "SQUARE CLEAR GLASSBOX", price: "30$" },
    {
      id: 6,
      image: ceramicplate,
      name: "4-PACK SMALL CERAMIC PLATES",
      price: "30$",
    },
    {
      id: 7,
      image: largeglassbox,
      name: "LARGE CLEAR GLASSBOX",
      price: "30$",
    },
    { id: 8, image: placemat, name: "ROUND JUTE PLACEMENT", price: "30$" },
    { id: 9, image: metalbasket, name: "METAL WIRE BASKET", price: "30$" },

    {
      id: 10,
      image: vaseImg,
      name: "BOHO CHIC",
      hasOverlay: true,
      overlayTitle: "BOHO CHIC",
      overlayText:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

  return (
    <div className="product-grid">
      {/* TOP GRID */}
      <div className="top-product-grid">
        {topProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <div className="product-label">
              <h3>{product.name}</h3>
              <button>VIEW DETAILS</button>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM GRID */}
      <div className="bottom-product-grid">
        {bottomProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            {product.hasOverlay ? (
              <div className="product-overlay">
                <h2>{product.overlayTitle}</h2>
                <p>{product.overlayText}</p>
                <button>VIEW ALL</button>
              </div>
            ) : (
              <div className="product-label">
                <h3>{product.name}</h3>
                <img src={stars} alt="Stars" className="star-ratings" />
                <p className="product-price">{product.price}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
