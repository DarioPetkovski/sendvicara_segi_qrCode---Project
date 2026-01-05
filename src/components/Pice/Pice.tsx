import RenderingProducts from "../renderingProducts/RenderingProducts";
import { products } from "../../data/data";

function Pice() {
  return (
    <div>
      <RenderingProducts
        props={products.pice}
        type="ПИЦИ И ПАСТАРМАЈЛИИ"
        link="pici"
      />
    </div>
  );
}

export default Pice;
