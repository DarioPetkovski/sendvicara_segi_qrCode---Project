import React from "react";
import { Link } from "react-router-dom";
import RenderingPackets from "./RenderingPackets";
import Header from "../header/Header";
import { packets } from "../../data/data";

function SkubiDuTwentyFive() {
  return (
    <div className="pb-5">
      <Header props="Скуби Ду Пакети" />
      <RenderingPackets
        pearents={packets.twentyFive[0].pearents}
        kolicina={packets.twentyFive[0].kolicina}
        toplaDaska2={packets.twentyFive[0].toplaDaska2}
        toplaDaska3={packets.twentyFive[0].toplaDaska3}
        toplaDaskaSalata2={packets.twentyFive[0].toplaDaskaSalata2}
        toplaDaskaSalata3={packets.twentyFive[0].toplaDaskaSalata3}
        kombiniranaPohovanoSkara2={
          packets.twentyFive[0].kombiniranaPohovanoSkara2
        }
        kombiniranaPohovanoSkara3={
          packets.twentyFive[0].kombiniranaPohovanoSkara3
        }
        kombiniranaPohovanoSkaraSalata2={
          packets.twentyFive[0].kombiniranaPohovanoSkaraSalata2
        }
        kombiniranaPohovanoSkaraSalata3={
          packets.twentyFive[0].kombiniranaPohovanoSkaraSalata3
        }
        toplaDaskaPosebnoSkara2={packets.twentyFive[0].toplaDaskaPosebnoSkara2}
        toplaDaskaPosebnoSkara3={packets.twentyFive[0].toplaDaskaPosebnoSkara3}
        toplaDaskaPosebnoSkarasalata2={
          packets.twentyFive[0].toplaDaskaPosebnoSkarasalata2
        }
        toplaDaskaPosebnoSkarasalata3={
          packets.twentyFive[0].toplaDaskaPosebnoSkarasalata3
        }
      />
      <h2 className="d-flex justify-content-center pb-5">
        <Link className="link_black" to={"/skubi du twenty"}>
          <i className="fa-solid fa-circle-arrow-left pr-5"></i>
        </Link>
        <Link className="link_black" to={"/skubi du thirty"}>
          <i className="fa-solid fa-circle-arrow-right"></i>
        </Link>
      </h2>
    </div>
  );
}

export default SkubiDuTwentyFive;
