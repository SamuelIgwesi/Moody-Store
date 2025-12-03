// import { useState } from 'react'
import Header from "./Components/Header";
import Infobar from "./Components/Infobar";
import Banner from "./Components/Banner";
import ProductGrid from "./Components/ProductGrid";

import "./App.css";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Infobar />
      <Banner />
      <ProductGrid />
    </>
  );
}

export default App;
