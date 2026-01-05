import React from "react";
import RenderingProducts from "../renderingProducts/RenderingProducts";
import { products } from "../../data/data";

function Burgeri() {
  return (
    <div>
      <RenderingProducts
        props={products.burgeri}
        type="БУРГЕРИ И ТОСТОВИ"
        link="burgeri i tostovi"
      />
    </div>
  );
}

export default Burgeri;
