function RenderingPackets({
  pearents,
  kolicina,
  toplaDaska2,
  toplaDaska3,
  toplaDaskaSalata2,
  toplaDaskaSalata3,
  kombiniranaPohovanoSkara2,
  kombiniranaPohovanoSkara3,
  kombiniranaPohovanoSkaraSalata2,
  kombiniranaPohovanoSkaraSalata3,
  toplaDaskaPosebnoSkara2,
  toplaDaskaPosebnoSkara3,
  toplaDaskaPosebnoSkarasalata2,
  toplaDaskaPosebnoSkarasalata3,
}: {
  pearents: string;
  kolicina: string;
  toplaDaska2: string;
  toplaDaska3: string;
  toplaDaskaSalata2: string;
  toplaDaskaSalata3: string;
  kombiniranaPohovanoSkara2: string;
  kombiniranaPohovanoSkara3: string;
  kombiniranaPohovanoSkaraSalata2: string;
  kombiniranaPohovanoSkaraSalata3: string;
  toplaDaskaPosebnoSkara2: string;
  toplaDaskaPosebnoSkara3: string;
  toplaDaskaPosebnoSkarasalata2: string;
  toplaDaskaPosebnoSkarasalata3: string;
}) {
  return (
    <div className="text_bold">
      <h1 className="text-center">Пакети за {pearents} возрасни </h1>
      <ul className="pr-5 pl-0">
        <p className="text-right mb-0">2 Часа 3 Часа</p>
        <li>
          ТОПЛА ДАСКА
          <p className="text-right mb-0">
            {kolicina} ДАСКИ............{toplaDaska2}ден. {toplaDaska3}ден.
          </p>
        </li>
        <li>
          ТОПЛА ДАСКА И САЛАТА
          <p className="text-right mb-0">
            Сезонска,Шопска,Грчка.......{kolicina}X{kolicina}.......
            {toplaDaskaSalata2}ден. {toplaDaskaSalata3}ден.
          </p>
        </li>
        <li>
          КОМБИНИРАНА ПОХОВАНО
          <p className="text-right mb-0">
            СО СКАРА.......{kolicina}X{kolicina}.......
            {kombiniranaPohovanoSkara2}ден. {kombiniranaPohovanoSkara3}ден.
          </p>
        </li>
        <li>
          КОМБИНИРАНА ПОХОВАНО
          <p className="text-right mb-0">
            СО СКАРА И САЛАТА.......{kolicina}X{kolicina}.......
            {kombiniranaPohovanoSkaraSalata2}
            ден. {kombiniranaPohovanoSkaraSalata3}ден.
          </p>
        </li>
        <li>
          ТОПЛА ДАСКА
          <p className="text-right mb-0">
            ПОСЕБНО СКАРА.......{kolicina}X{kolicina}.......
            {toplaDaskaPosebnoSkara2}ден. {toplaDaskaPosebnoSkara3}ден.
          </p>
        </li>
        <li>
          ТОПЛА ДАСКА-ПОСЕБНО СКАРА
          <p className="text-right mb-0">
            Сезонска,Шопска,Грчка.{kolicina}X{kolicina}..{kolicina}X{kolicina}
            ..{kolicina}X{kolicina}.{toplaDaskaPosebnoSkarasalata2}
            ден. {toplaDaskaPosebnoSkarasalata3}ден.
          </p>
        </li>
      </ul>
      <ul>
        <li>ЦЕЗАР САЛАТА 300 ден.</li>
        <li>
          АЛКОХОЛ ЗА 2ч НЕОГРАНИЧЕНО 650 ден. за 3ч 1000 ден.{" "}
          <p className="mb-0">
            РАКИЈА ТИКВЕШКА,КОЊАК,УЗО,ПИВО - СКОПСКО,СМУТ,ЗЛАТЕН ДАБ, ВИНО -
            БЕЛО,ЦРВЕНО
          </p>
        </li>
      </ul>
      <ul>
        <p className="mb-0">СО ПАКЕТ ДОБИВАТЕ:</p>
        <li>ПРОСТОР</li>
        <li>
          ГРИЦКИ И ФАМИЛИЈАРНА ПИЦА ЗА ДЕЦА ИЛИ ДОПЛАТА ОД 600 ден. МЕСТО ПИЦА
          МОЖЕ КИДС ДАСКА
        </li>
        <li>ПОКАНИ</li>
        <li>
          НЕОГРАНИЧЕНО ПИЕНЊЕ{" "}
          <p className="mb-0">
            КОКАКОЛА,ФАНТА,ШВЕПС,ЃУС,ГАЗИРАНА И НЕГАЗИРАНА ВОДА
          </p>
        </li>
        <li>ФУРНАРИНКИ И КИФЛИЧКИ</li>
      </ul>
    </div>
  );
}

export default RenderingPackets;
