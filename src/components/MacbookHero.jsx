// import DashboardMock from "./DashboardMock";
// import macbook from "../assets/macbook.png";

// export default function MacbookHero() {
//   return (
//     <div className="relative w-full max-w-4xl mx-auto">

//       {/* MacBook Image */}
//       <img
//         src={macbook}
//         alt="MacBook preview"
//         className="w-full pointer-events-none select-none"
//       />

//       {/* SCREEN OVERLAY */}
//       <div
//         className="
//           absolute
//           top-[12%]
//           left-[10%]
//           w-[80%]
//           h-[68%]
//           rounded-lg
//           overflow-hidden
//           shadow-inner
//         "
//       >
//         <DashboardMock />
//       </div>

//     </div>
//   );
// }
// import RealDashboard from "./RealDashboard";

// export default function MacbookHero() {
//   return (
//     <div className="relative mx-auto mt-32 w-[900px] z-10">
//       <div className="rounded-2xl border border-white/10 bg-black shadow-[0_40px_120px_rgba(168,85,247,0.25)]">
//         <RealDashboard />
//       </div>
//     </div>
//   );
// }
import RealDashboard from "./RealDashboard";

export default function MacbookHero() {
  return (
    <div className="relative mx-auto mt-32 w-[900px] z-10">
      <div className="rounded-2xl border border-white/10 bg-black shadow-[0_40px_120px_rgba(168,85,247,0.25)]">
        
        {/* 👇 THIS IS THE MACBOOK SCREEN */}
        <div className="h-[420px] overflow-hidden">
          <RealDashboard />
        </div>

      </div>
    </div>
  );
}

