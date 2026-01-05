import RenderingProducts from "../renderingProducts/RenderingProducts";
import { products } from "../../data/data";

function Salate() {
  return (
    <div>
      <RenderingProducts props={products?.salate} type="САЛАТИ" link="salati" />
    </div>
  );
}

export default Salate;
