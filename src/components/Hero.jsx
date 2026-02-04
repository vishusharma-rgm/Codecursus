import Macbook3D from "./Macbook3D";

import { Link } from "react-router-dom";

export default function Hero() {
  return (
    // mt-20 => navbar ke niche
    <section className="relative min-h-[calc(100vh-80px)] mt-20 px-40">

      {/* BACKGROUND GLOWS (SAFE) */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] bg-purple-600/30 blur-[160px]" />
      <div className="pointer-events-none absolute top-20 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-[140px]" />

      {/* HERO MAIN GRID */}
      <div className="relative grid grid-cols-2 gap-16 items-center pt-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* TOP TEXT (UP) */}
          <div className="-mt-2 space-y-4 relative top-20">
            <span className="inline-block px-4 py-1 text-sm rounded-full bg-white/10 text-purple-300">
              Next-gen coding platform
            </span>

            <h1 className="text-5xl font-bold leading-tight text-white">
              Code in a <br />
              <span className="text-purple-400">New Dimension</span>
              
            </h1>
            <div className="mt-6">
  <Link
    to="/login?mode=signup"
    className="
      inline-block
      px-6 py-3 rounded-xl
      bg-gradient-to-r from-purple-600 to-indigo-600
      text-white font-medium
      shadow-[0_0_25px_rgba(139,92,246,0.6)]
      hover:shadow-[0_0_40px_rgba(139,92,246,0.9)]
      hover:scale-[1.05]
      transition-all duration-300
    "
  >
    Create Account
  </Link>
</div>

         

            <p className="text-gray-400 max-w-md">
              Solve problems, execute instantly, and prepare with a platform
              built for real developers.
            </p>
          </div>

          {/* SECONDARY TEXT (DOWN) */}
          <div className="mt-48 space-y-4">
            <h2 className="text-2xl font-semibold text-white">
              Practice coding interviews like a pro
            </h2>

            <p className="text-gray-400 max-w-md">
              Solve real interview problems and build confidence with
              real execution.
            </p>

            <div className="flex gap-4 mt-4">
              <button className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 transition">
                Start Practicing
              </button>
              <button className="px-6 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition">
                Explore Problems
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT MACBOOK (SLIGHTLY UP) */}
        <div className="relative z-10 mt-32">
          <Macbook3D />
        </div>

      </div>

      {/* FEATURE BLOCKS (NORMAL FLOW – NO OVERLAP BUG) */}
      <div className="relative z-20 mt-56">
        <div className="grid grid-cols-3 gap-6 max-w-6xl mx-auto">

          {/* BLOCK 1 */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition">
            <div className="text-yellow-400 text-3xl mb-3 drop-shadow-[0_0_14px_rgba(250,204,21,0.9)]">
              {"</>"}
            </div>
            <h3 className="text-white font-semibold">Real Coding Challenges</h3>
            <p className="text-gray-400 text-sm mt-2">
              Industry-level interview problems, not toy examples.
            </p>
          </div>

          {/* BLOCK 2 */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition">
            <div className="text-blue-400 text-3xl mb-3 drop-shadow-[0_0_14px_rgba(96,165,250,0.9)]">
              ⚡
            </div>
            <h3 className="text-white font-semibold">Instant Execution</h3>
            <p className="text-gray-400 text-sm mt-2">
              Run your code instantly with real outputs.
            </p>
          </div>

          {/* BLOCK 3 */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition">
            <div className="text-pink-400 text-3xl mb-3 drop-shadow-[0_0_14px_rgba(236,72,153,0.9)]">
              ✓
            </div>
            <h3 className="text-white font-semibold">Hidden Test Cases</h3>
            <p className="text-gray-400 text-sm mt-2">
              Write optimized solutions, not hacks.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}
