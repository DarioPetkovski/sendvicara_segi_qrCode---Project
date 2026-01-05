import { Link } from "react-router-dom";
import Header from "../header/Header";

function Segi() {
  return (
    <div>
      <Header props="Сендвичара Шеги" />
      <div className="d-flex justify-content-center">
        <ul className="mb-5 pl-0">
          <Link className="link" to={"/sendvicara segi/daski"}>
            <li className="w-100 btnMain mt-5 text-center">ДАСКИ</li>
          </Link>
          <Link className="link" to={"/sendvicara segi/pici"}>
            <li className="w-100 btnMain mt-5 text-center">
              ПИЦИ И ПАСТАРМАЈЛИИ
            </li>
          </Link>
          <Link className="link" to={"/sendvicara segi/burgeri i tostovi"}>
            <li className="w-100 btnMain mt-5 text-center">
              БУРГЕРИ И ТОСТОВИ
            </li>
          </Link>
          <Link className="link" to={"/sendvicara segi/salati"}>
            <li className="w-100 btnMain mt-5 text-center">САЛАТИ</li>
          </Link>
        </ul>
      </div>
    </div>
  );
}

export default Segi;
