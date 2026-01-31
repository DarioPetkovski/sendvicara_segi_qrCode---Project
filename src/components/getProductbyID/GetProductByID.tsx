import { useParams } from "react-router-dom";
import { TypeInterface } from "../../Interfaces/Interfaces";
import Header from "../header/Header";

function GetProductByID({ props }: { props: TypeInterface[] }) {
  const { id } = useParams();
  const product = props.find((item: TypeInterface) => item.id === id);
  return (
    <div className="d-flex flex-column justify-content-center align-items-center text-center pad_bot">
      <div className="w-100">
        <Header props={product?.name} />
      </div>
      <h1 className="mt-4">{product?.price}</h1>
      <div className="productImg_con mt-3 mb-3">
        <img className="w-100 h-100" src={product?.img} alt="" />
      </div>
      <ul className="pl-0 text-left">
        {product?.supplies.map((item, index) => {
          return (
            <li className="f-size" key={index}>
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default GetProductByID;
