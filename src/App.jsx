// src/App.js
import { Routes, Route } from "react-router-dom";
import Headerr from "./Components/Headerr";
import Hero from "./Components/Hero";
import Work from "./Components/Work";
import Grow from "./Components/Grow";
import Business from "./Components/Business";
import Plans from "./Components/Plans";
import Accordian from "./Components/Accordian";
import Client from "./Components/Client";
import Footer from "./Components/Footer";
import HaseebCeo from "./Components/HaseebCeo";
import Project from "./Components/Project";
import Workings from "./Components/Workings";
import Risked from "./Components/Risked";
import Founders from "./Components/Founders";
import WhoAm from "./Components/WhoAm";
import Card from "./Components/Card";
import Dashlayoutt from "./Dashboard/Layout/Dashlayout";
import Car from "./Dash_lay/Careers/Car";
import Login from "./Components/Login";

function HomePage() {
  return (
    <div>
      <Headerr />
      <Hero />
      <Business />
      <Project />
      <Workings />
      <Risked />
      <Founders />

      <Work />
      <WhoAm />
      <Card />

      {/* <Grow /> */}
      {/* <Plans /> */}
      <Accordian />

      <Client />

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/Login" element={<Login />}></Route>
      <Route path="/career" element={<Dashlayoutt />}>
        <Route index element={<Car />} />
      </Route>
    </Routes>
  );
}

export default App;
