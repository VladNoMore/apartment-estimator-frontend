import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<div className="p-12 text-center">Coming soon.</div>} />
        </Routes>
      </main>
    </div>
  );
}
