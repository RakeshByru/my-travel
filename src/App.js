import {  Routes  ,Route} from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Header from "./Components/Common/Header/Header";
import Footer from "./Components/Common/Footer/Footer";

function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer/>
    
    </div>
  );
}

export default App;
