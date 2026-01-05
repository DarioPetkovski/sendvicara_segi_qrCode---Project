import { useState } from "react";
import { Link } from "react-router-dom";

function MainPage() {
  const [slider, setSlider] = useState(false);
  return (
    <div>
      <div className="pt-3 pb-3 m-0 text-center headerMain position-relative">
        <h2 className="m-0">МЕНИ</h2>
        <i
          onClick={() => setSlider(true)}
          className="fa-solid fa-bars barss"
        ></i>
      </div>
      <div className={`slider ${slider ? "" : "slider_margin"}`}>
        <i
          onClick={() => setSlider(false)}
          className="fa-solid fa-xmark x_mark"
        ></i>
        <Link className="link" to={"/"}>
          <p className="slider_btn text-center">Врати се на почетна страна</p>
        </Link>
        <Link
          to={"/kontakti"}
          className=" link link_black slider_btn contact_btn text-center"
        >
          Контакти
        </Link>
        <hr className="line" />
        <small className="links-text">Линкови од социјални мрежи!</small>
        <a
          href="https://www.facebook.com/dejan.petkovski.756?rdid=axxoB0CcAd8zmUaY&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1A7Cn8yVKi%2F#"
          target="_blank"
          className="link link_white"
        >
          <i className="fa-brands fa-facebook"></i>
        </a>
        <a
          className="link link_white"
          target="_blank"
          href="https://www.instagram.com/segiklovn/?igsh=MWZlYXB6MDhmdzAxbg%3D%3D#"
        >
          <i className="fa-brands fa-instagram"></i>
        </a>
        <small className="slider_footer">
          CopyRight &copy; 2025 dariopetkovski2@yahoo.com
        </small>
      </div>
      <div>
        <div className="mainBlock d-flex justify-content-center">
          <ul className="padd pl-0">
            <small className="m-0">
              Избери мени и кликни!!!
              <Link className="link" to={"skubi du no parents"}>
                <li className="w-100 btnMain text-center">СКУБИ ДУ</li>
              </Link>
            </small>
            <Link className="link" to={"sendvicara segi"}>
              <li className="w-100 btnMain mt-5 text-center">
                СЕНДВИЧАРА ШЕГИ
              </li>
            </Link>
            <Link className="link" to={"dubai games"}>
              <li className="w-100 btnMain mt-5 text-center">ДУБАИ ГЕЈМС</li>
            </Link>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default MainPage;
