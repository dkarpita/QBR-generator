import { BrowserRouter, Routes, Route } from "react-router-dom";
import GenerateQBR from "./pages/generateQBR";
import ViewQBR from "./pages/viewQBR";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GenerateQBR />} />
        <Route path="/qbr/:accountId" element={<ViewQBR />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
