import PerfGate from "./effects/PerfGate";
import SpaceCanvas from "./effects/SpaceCanvas";
import MouseLight from "./effects/MouseLight";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import TrustSection from "./components/TrustSection";



export default function App(){
  return (
    <PerfGate>
      <SpaceCanvas/>
      <MouseLight/>
      <Navbar/>
      <Hero/>
      <Features/>
      <TrustSection/>
      
    </PerfGate>
  );
}
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import PerfGate from "./effects/PerfGate";
// import SpaceCanvas from "./effects/SpaceCanvas";
// import MouseLight from "./effects/MouseLight";

// import Navbar from "./components/Navbar";

// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import NotFound from "./pages/NotFound";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <PerfGate>

//         {/* BACKGROUND */}
//         <div className="fixed inset-0 -z-10 pointer-events-none">
//           <SpaceCanvas />
//           <MouseLight />
//         </div>

//         {/* UI */}
//         <Navbar />

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>

//       </PerfGate>
//     </BrowserRouter>
//   );
// }
