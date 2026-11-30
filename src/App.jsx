
import { Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Home from "@/pages/Home";

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={4000}
      />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}
