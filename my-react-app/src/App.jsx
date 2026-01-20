import './App.css'
import { Routes, Route } from "react-router-dom";
import ToastComponent from "./Wrapper/ToastComponent/ToastComponent";
import OTP from "./Wrapper/OTP/OTP";
import ReactStepper from "./Wrapper/ReactStepper/ReactStepper";
import ReactPagination from "./Wrapper/ReactPagination/ReactPagination";
import Carousel from "./Wrapper/Carousel/Carousel"
function App() {

  return (
    <>
     <Routes>
      <Route path="/toast" element={<ToastComponent />} />
      <Route path="/otp" element={<OTP />} />
      <Route path="/stepper" element={<ReactStepper />} />
      <Route path="/pagination" element={<ReactPagination />} />
      <Route path="/carousel" element={<Carousel />} /> 
      <Route path="/" element={<Carousel />} /> 
    </Routes>
    </>
  )
}

export default App
