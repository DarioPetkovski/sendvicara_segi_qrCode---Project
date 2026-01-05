export interface TypeInterface {
  id: string;
  name: string;
  price: string;
  img: string;
  supplies: string[];
}
export interface ProductInterface {
  daske: {
    id: string;
    name: string;
    price: string;
    img: string;
    supplies: string[];
  }[];
  pice: {
    id: string;
    name: string;
    price: string;
    img: string;
    supplies: string[];
  }[];
  burgeri: {
    id: string;
    name: string;
    price: string;
    img: string;
    supplies: string[];
  }[];
  salate: {
    id: string;
    name: string;
    price: string;
    img: string;
    supplies: string[];
  }[];
}
export interface PacketItem {
  id: string;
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
}

export interface Packets {
  noParents: PacketItem[];
  five: PacketItem[];
  ten: PacketItem[];
  fiftheen: PacketItem[];
  twenty: PacketItem[];
  twentyFive: PacketItem[];
  thirty: PacketItem[];
  thirtyFive: PacketItem[];
  fourty: PacketItem[];
  fourtyFive: PacketItem[];
  fivty: PacketItem[];
}
