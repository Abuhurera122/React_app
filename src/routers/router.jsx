import { BrowserRouter, Routes,Route } from "react-router-dom";
import Login from "../pages/login";
import Home from "../pages/home";
import Test from "../pages/test";

export default function Router() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/home" element={<Home/>}/>
    <Route path="/test" element={<Test/>}/>
    </Routes>
    </BrowserRouter>
    
  )
}