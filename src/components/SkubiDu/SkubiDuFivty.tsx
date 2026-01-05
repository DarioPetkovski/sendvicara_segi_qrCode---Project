import React from "react";
import { Link } from "react-router-dom";
import Header from "../header/Header";
import RenderingPackets from "./RenderingPackets";
import { packets } from "../../data/data";

function SkubiDuFivty() {
  return (
    <div className="pb-5">
      <Header props="Скуби Ду Пакети" />
      <RenderingPackets
        pearents={packets.fivty[0].pearents}
        kolicina={packets.fivty[0].kolicina}
        toplaDaska2={packets.fivty[0].toplaDaska2}
        toplaDaska3={packets.fivty[0].toplaDaska3}
        toplaDaskaSalata2={packets.fivty[0].toplaDaskaSalata2}
        toplaDaskaSalata3={packets.fivty[0].toplaDaskaSalata3}
        kombiniranaPohovanoSkara2={packets.fivty[0].kombiniranaPohovanoSkara2}
        kombiniranaPohovanoSkara3={packets.fivty[0].kombiniranaPohovanoSkara3}
        kombiniranaPohovanoSkaraSalata2={
          packets.fivty[0].kombiniranaPohovanoSkaraSalata2
        }
        kombiniranaPohovanoSkaraSalata3={
          packets.fivty[0].kombiniranaPohovanoSkaraSalata3
        }
        toplaDaskaPosebnoSkara2={packets.fivty[0].toplaDaskaPosebnoSkara2}
        toplaDaskaPosebnoSkara3={packets.fivty[0].toplaDaskaPosebnoSkara3}
        toplaDaskaPosebnoSkarasalata2={
          packets.fivty[0].toplaDaskaPosebnoSkarasalata2
        }
        toplaDaskaPosebnoSkarasalata3={
          packets.fivty[0].toplaDaskaPosebnoSkarasalata3
        }
      />
      <h2 className="d-flex justify-content-center pb-5">
        <Link className="link_black" to={"/skubi du fourtyFive"}>
          <i className="fa-solid fa-circle-arrow-left pr-5"></i>
        </Link>
      </h2>
    </div>
  );
}

export default SkubiDuFivty;
