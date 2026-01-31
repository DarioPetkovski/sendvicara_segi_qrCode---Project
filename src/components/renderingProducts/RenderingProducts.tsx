import { Link } from "react-router-dom";
import { TypeInterface } from "../../Interfaces/Interfaces";
import Header from "../header/Header";

function RenderingProducts({
  props,
  type,
  link,
}: {
  props: TypeInterface[];
  type: string;
  link: string;
}) {
  return (
    <div className="pb-5">
      <div className="pb-5">
        <Header props={type} />
        <ul className="mb-5">
          {props.map((item: TypeInterface, index: number) => {
            return (
              <li key={index} className="w-100 mt-5 f-size text_bold ">
                <Link to={`/sendvicara segi/${link}/${item.id}`}>
                  <img className="product_img" src={item.img} alt={item.name} />
                </Link>{" "}
                {item.name} ...... {item.price}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default RenderingProducts;
