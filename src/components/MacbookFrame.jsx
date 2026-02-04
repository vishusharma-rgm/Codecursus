import DashboardMock from "./DashboardMock";

export default function MacbookFrame() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">

      {/* ===== SCREEN FRAME ===== */}
      <div className="relative rounded-[28px] bg-[#0a0a0a] p-[10px] shadow-[0_40px_120px_rgba(0,0,0,0.8)]">

        {/* Bezel */}
        <div className="relative rounded-[22px] bg-black overflow-hidden aspect-[16/10]">

          {/* Glass reflection */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/10 via-transparent to-transparent" />

          {/* Screen content */}
          <div className="relative w-full h-full scale-[0.92] origin-center">
            <DashboardMock />
          </div>
        </div>
      </div>

      {/* ===== MACBOOK BASE ===== */}
      <div className="relative mt-2">
        {/* Upper lip */}
        <div className="h-2 w-[92%] mx-auto bg-gradient-to-b from-gray-500 to-gray-700 rounded-t-xl" />
        
        {/* Keyboard deck */}
        <div className="h-6 w-full bg-gradient-to-b from-gray-600 to-gray-800 rounded-b-2xl shadow-inner" />

        {/* Trackpad hint */}
        <div className="absolute left-1/2 top-2 -translate-x-1/2 w-24 h-2 bg-black/30 rounded-md" />
      </div>
    </div>
  );
}
