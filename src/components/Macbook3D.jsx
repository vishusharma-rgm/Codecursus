// import DashboardMock from "./DashboardMock";

// export default function Macbook3D() {
//   return (
//     <div className="relative mx-auto max-w-4xl">

//       {/* PERSPECTIVE WRAPPER */}
//       <div
//         className="
//           relative
//           mx-auto
//           w-full
//           [transform:perspective(1600px)_rotateX(8deg)]
//         "
//       >

//         {/* SCREEN */}
//         <div className="relative bg-black rounded-[28px] p-3 shadow-[0_60px_140px_rgba(0,0,0,0.9)]">

//           {/* Bezel */}
//           <div className="relative bg-[#0a0a0a] rounded-[22px] overflow-hidden h-[420px]">

//             {/* Glass reflection */}
//             <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/10 via-transparent to-transparent z-10" />

//             {/* SCROLLABLE SCREEN CONTENT */}
//             <div className="absolute inset-0 overflow-y-auto scrollbar-hide">
//               <DashboardMock />
//             </div>

//           </div>
//         </div>

//         {/* BASE */}
//         <div className="relative mt-3">
//           <div className="h-3 w-[94%] mx-auto bg-gradient-to-b from-gray-500 to-gray-700 rounded-t-xl" />
//           <div className="h-8 w-full bg-gradient-to-b from-gray-600 to-gray-800 rounded-b-2xl shadow-inner" />
//           <div className="absolute left-1/2 top-3 -translate-x-1/2 w-28 h-2 bg-black/40 rounded-md" />
//         </div>

//       </div>
//     </div>
//   );
// }
import RealDashboard from "./RealDashboard";

export default function Macbook3D() {
  return (
    <div className="relative mx-auto max-w-4xl">

      {/* PERSPECTIVE WRAPPER */}
      <div
        className="
          relative
          mx-auto
          w-full
          [transform:perspective(1600px)_rotateX(8deg)]
        "
      >

        {/* SCREEN */}
        <div className="relative bg-black rounded-[28px] p-3 shadow-[0_60px_140px_rgba(0,0,0,0.9)]">

          {/* BEZEL */}
          <div className="relative bg-[#0a0a0a] rounded-[22px] overflow-hidden h-[420px]">

            {/* GLASS REFLECTION */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/10 via-transparent to-transparent z-20" />

            {/* 👇 REAL SCROLLABLE SCREEN */}
            <div className="absolute inset-0 overflow-hidden z-10">
              <RealDashboard />
            </div>

          </div>
        </div>

        {/* BASE */}
        <div className="relative mt-3">
          <div className="h-3 w-[94%] mx-auto bg-gradient-to-b from-gray-500 to-gray-700 rounded-t-xl" />
          <div className="h-8 w-full bg-gradient-to-b from-gray-600 to-gray-800 rounded-b-2xl shadow-inner" />
          <div className="absolute left-1/2 top-3 -translate-x-1/2 w-28 h-2 bg-black/40 rounded-md" />
        </div>

      </div>
    </div>
  );
}
