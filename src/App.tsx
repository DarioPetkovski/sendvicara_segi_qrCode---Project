import { Routes, BrowserRouter as Router, Route } from "react-router-dom";
import "./App.css";
import Footer from "./components/footer/Footer";
import MainPage from "./components/MainPage/MainPage";
import SkubiDu from "./components/SkubiDu/SkubiDu";
import Segi from "./components/Segi/Segi";
import Daske from "./components/Daske/Daske";
import GetProductByID from "./components/getProductbyID/GetProductByID";
import Pice from "./components/Pice/Pice";
import { products } from "./data/data";
import Salate from "./components/salate/Salate";
import Dubai from "./components/Dubai/Dubai";
import UseWindowWidth from "./components/UseWindowWidth/UseWindowWidth";
import SkubiDuTen from "./components/SkubiDu/SkubiDuTen";
import SkubiDuFiftheen from "./components/SkubiDu/SkubiDuFiftheen";
import SkubiDuTwenty from "./components/SkubiDu/SkubiDuTwenty";
import SkubiDuTwentyFive from "./components/SkubiDu/SkubiDuTwentyFive";
import SkubiDuThirty from "./components/SkubiDu/SkubiDuThirty";
import SkubiDuThirtyFive from "./components/SkubiDu/SkubiDuThirtyFive";
import SkubiDufourty from "./components/SkubiDu/SkubiDufourty";
import SkubiDuFourtyFive from "./components/SkubiDu/SkubiDuFourtyFive";
import SkubiDuFivty from "./components/SkubiDu/SkubiDuFivty";
import SkubiDuZero from "./components/SkubiDu/SkubiDuZero";
import Burgeri from "./components/Burgeri/Burgeri";
import Contacts from "./components/Contacts/Contacts";
import DubaiParents from "./components/Dubai/DubaiParents";

function App() {
  const width = UseWindowWidth();

  if (width > 600) {
    return (
      <div className="uncomfortable-resolution">
        <h2>
          Се извинуваме! Не можете да ја користите оваа апликација на големи
          екрани. Ве молиме отворете ја оваа апликација од вашиот телефон.
        </h2>
      </div>
    );
  }

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/skubi du no parents" element={<SkubiDuZero />} />
          <Route path="/skubi du five" element={<SkubiDu />} />
          <Route path="/skubi du ten" element={<SkubiDuTen />} />
          <Route path="/skubi du fiftheen" element={<SkubiDuFiftheen />} />
          <Route path="/skubi du twenty" element={<SkubiDuTwenty />} />
          <Route path="/skubi du twentyFive" element={<SkubiDuTwentyFive />} />
          <Route path="/skubi du thirty" element={<SkubiDuThirty />} />
          <Route path="/skubi du thirtyFive" element={<SkubiDuThirtyFive />} />
          <Route path="/skubi du fourty" element={<SkubiDufourty />} />
          <Route path="/skubi du fourtyFive" element={<SkubiDuFourtyFive />} />
          <Route path="/skubi du fivty" element={<SkubiDuFivty />} />
          <Route path="/dubai games" element={<Dubai />} />
          <Route path="/dubai games parents" element={<DubaiParents />} />
          <Route path="/sendvicara segi" element={<Segi />} />
          <Route path="/sendvicara segi/daski" element={<Daske />} />
          <Route path="/sendvicara segi/pici" element={<Pice />} />
          <Route path="/sendvicara segi/salati" element={<Salate />} />
          <Route path="/kontakti" element={<Contacts />} />
          <Route
            path="/sendvicara segi/burgeri i tostovi"
            element={<Burgeri />}
          />
          <Route
            path="/sendvicara segi/daski/:id"
            element={<GetProductByID props={products.daske} />}
          />
          <Route
            path="/sendvicara segi/pici/:id"
            element={<GetProductByID props={products.pice} />}
          />
          <Route
            path="/sendvicara segi/burgeri i tostovi/:id"
            element={<GetProductByID props={products.burgeri} />}
          />
          <Route
            path="/sendvicara segi/salati/:id"
            element={<GetProductByID props={products.salate} />}
          />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
