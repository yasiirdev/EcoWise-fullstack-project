import { Outlet } from "react-router";
import "./App.css";
import Footer from "../src/layout/about-app/footer";
import Header from "../src/layout/about-app/header";

function App() {



  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;
