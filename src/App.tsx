
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import TableSketches from "./components/TableSketches";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/images" element={<TableSketches />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
