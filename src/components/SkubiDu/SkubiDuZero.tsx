import React from "react";
import Header from "../header/Header";
import { Link } from "react-router-dom";

function SkubiDuZero() {
  return (
    <div className="pb-5 text_bold">
      <Header props="Скуби Ду Пакети" />
      <h1 className="text-center">Пакет без родители прослава само за деца </h1>
      <ul>
        <h3>РОДЕНДЕСКА ПРОСЛАВА:</h3>
        <li>
          <div>
            <h5 className="mb-0">2 часа</h5>
            <h4>6500 ден.</h4>
          </div>
        </li>
        <li>
          <div>
            <h5 className="mb-0">3 часа</h5>
            <h4>8000 ден.</h4>
          </div>
        </li>
      </ul>
      <ul>
        <h3>СО ПАКЕТИ ДОБИВАТЕ:</h3>
        <li>
          <p>ПРОСТОР</p>
        </li>
        <li>
          <p>
            ГРИЦКИ И ФАМИЛИЈАРНА ПИЦА ЗА ДЕЦА ИЛИ СО ДОПЛАТА ОД 600 ДЕН МЕСТО
            ПИЦА МОЖЕ КИДС ДАСКА
          </p>
        </li>
        <li>
          <p>ПОКАНИ</p>
        </li>
        <li>
          <p>
            НЕОГРАНИЧЕНО ПИЕНЊЕ: КОКАКОЛА,ФАНТА,ШВЕПС,ЃУС,ГАЗИРАНА ИЛИ
            НЕГАЗИРАНА ВОДА
          </p>
        </li>
      </ul>
      <h2 className="d-flex justify-content-center pb-5">
        <Link className="link_black" to={"/skubi du five"}>
          <i className="fa-solid fa-circle-arrow-right"></i>
        </Link>
      </h2>
    </div>
  );
}

export default SkubiDuZero;
