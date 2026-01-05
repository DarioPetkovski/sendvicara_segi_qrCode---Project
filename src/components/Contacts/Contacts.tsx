import React from "react";
import Header from "../header/Header";

function Contacts() {
  return (
    <div>
      <Header props="Контакти" />
      <div className="pb-5">
        <h3>БРОЈ НА СКУБИ ДУ:</h3>
        <h2>071-296-304</h2>
        <h2>078-257-775</h2>
      </div>
      <div className="pb-5">
        <h3>БРОЈ НА СЕНДВИЧАРА ШЕГИ:</h3>
        <h2>071-296-303</h2>
        <h2>077-960-962</h2>
      </div>
      <div className="pb-5">
        <h3>БРОЈ НА ГЕЈМС ДУБАИ:</h3>
        <h2>071-296-304</h2>
        <h2>078-257-775</h2>
      </div>
    </div>
  );
}

export default Contacts;
