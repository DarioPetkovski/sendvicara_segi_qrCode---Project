import { Link } from "react-router-dom";
import Header from "../header/Header";

function Dubai() {
  return (
    <div className="pb-5 f-size-dubai">
      <Header props="Дубаи Гејмс Пакети" />
      <h1 className="text-center">Дубаи Гејмс Мени</h1>
      <div>
        <h3>20 деца:</h3>
        <h4>2h..........................7000 ден.</h4>
        <h4>3h..........................9000 ден.</h4>
        <ul>
          <li>Грицки</li>
          <li>
            Кидс даска: бургери,тостови,пици,пилешки прсти,помес топчиња и
            помфрит
          </li>
          <li>Сокови газирани, негазирани и коктели</li>
        </ul>
      </div>
      <div>
        <h3>30 деца:</h3>
        <h4>2h..........................8500 ден.</h4>
        <h4>3h..........................10000 ден.</h4>
        <ul>
          <li>Грицки</li>
          <li>
            Кидс даска: бургери,тостови,пици,пилешки прсти,помес топчиња и
            помфрит
          </li>
          <li>Сокови газирани, негазирани и коктели</li>
        </ul>
      </div>
      <div>
        <h3>40 деца:</h3>
        <h4>2h..........................10000 ден.</h4>
        <h4>3h..........................12000 ден.</h4>
        <ul>
          <li>Грицки</li>
          <li>
            Кидс даска: бургери,тостови,пици,пилешки прсти,помес топчиња и
            помфрит
          </li>
          <li>Сокови газирани, негазирани и коктели</li>
        </ul>
        <div className="text-center pb-5 f-size-dubai">
          <h1 className="pb-2">
            <Link className="link_black" to={"/dubai games parents"}>
              <i className="fa-solid fa-circle-arrow-right"></i>
            </Link>
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Dubai;
