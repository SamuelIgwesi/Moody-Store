// import { useState } from 'react'
import Header from "./Components/Header";
import Infobar from "./Components/Infobar";
import Banner from "./Components/Banner";
import ProductGrid from "./Components/ProductGrid";
import Banner2 from "./Components/Banner2";

import "./App.css";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Infobar />
      <Banner />
      <ProductGrid />
      <Banner2 />
    </>
  );
}

export default App;
