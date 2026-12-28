import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import BookingPage from "./pages/BookingPage";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage variant="main" />} />
          <Route path="/bathroom-remodel" element={<LandingPage variant="main" />} />
          <Route path="/tub-to-shower" element={<LandingPage key="tub" variant="tub-to-shower" />} />
          <Route path="/shower-remodel" element={<LandingPage key="shower" variant="shower-remodel" />} />
          <Route path="/walk-in-showers" element={<LandingPage key="walkin" variant="walk-in-showers" />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="*" element={<LandingPage variant="main" />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
