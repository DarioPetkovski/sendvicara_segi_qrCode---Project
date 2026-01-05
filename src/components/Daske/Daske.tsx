import { products } from "../../data/data";
import RenderingProducts from "../renderingProducts/RenderingProducts";

function Daske() {
  return (
    <div>
      <RenderingProducts props={products.daske} type="ДАСКИ" link="daski" />
    </div>
  );
}

export default Daske;
