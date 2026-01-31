import React from "react";
import Header from "../header/Header";
import { Link } from "react-router-dom";

function DubaiParents() {
  return (
    <div>
      <div className="pb-5 f-size-dubai">
        <Header props="Дубаи Гејмс Пакети" />
        <h1 className="text-center">Дубаи Гејмс Мени за Возрасни</h1>
        <div>
          <h3>5 возрасни:</h3>
          <h4>2h..........................2000 ден.</h4>
          <h4>3h..........................2500 ден.</h4>
          <ul>
            <li>Комбинирана даска 1</li>
            <li>Салата по избор 1</li>
            <li>Фурнаринки 1</li>
            <li>Пиење: безалкохолно и алкохолно</li>
          </ul>
        </div>
        <div className="pb-5">
          <h3>10 возрасни:</h3>
          <h4>2h..........................4000 ден.</h4>
          <h4>3h..........................5000 ден.</h4>
          <ul>
            <li>Комбинирана даска 2</li>
            <li>Салата по избор 2</li>
            <li>Фурнаринки 2</li>
            <li>Пиење: безалкохолно и алкохолно</li>
          </ul>
          <div className="text-center">
            <h1 className="pb-2">
              <Link className="link_black" to={"/dubai games"}>
                <i className="fa-solid fa-circle-arrow-left"></i>
              </Link>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DubaiParents;
