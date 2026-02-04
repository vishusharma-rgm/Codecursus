
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// export default function Navbar() {
//   const [loaded, setLoaded] = useState(false);

//   useEffect(() => {
//     setLoaded(true);
//   }, []);

//   return (
//     <nav className="fixed top-0 left-0 w-full z-[9999] bg-black/40 backdrop-blur-xl">
//       <div className="max-w-7xl mx-auto px-8 py-4 flex items-center">

//         {/* LEFT : LOGO */}
//         <div className="flex items-center gap-3">
//           <div
//             className={`
//               relative w-12 h-12 rounded-2xl
//               bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500
//               flex items-center justify-center
//               shadow-[0_10px_40px_rgba(139,92,246,0.8)]
//               ring-1 ring-white/20
//               transition-all duration-700 ease-out
//               ${loaded ? "rotate-0 scale-100" : "-rotate-180 scale-50"}
//             `}
//           >
//             <div className="absolute inset-[2px] rounded-xl bg-black/40 backdrop-blur-md" />
//             <span className="relative text-white font-extrabold text-xl">&lt;/&gt;</span>
//           </div>

//           <Link to="/" className="text-2xl font-extrabold tracking-wide text-white">
//             Code<span className="text-purple-400">Course</span>
//           </Link>
//         </div>

//         {/* RIGHT : NAV LINKS */}
//         <div className="ml-auto flex items-center gap-8 text-lg font-medium">

//           <Link to="/" className="text-white hover:text-purple-400 transition">
//             Home
//           </Link>

//           <Link to="/problems" className="text-white hover:text-purple-400 transition">
//             Problems
//           </Link>

//           <Link to="/leaderboard" className="text-white hover:text-purple-400 transition">
//             Leaderboard
//           </Link>

//           <Link to="/about" className="text-white hover:text-purple-400 transition">
//             About
//           </Link>

//           {/* SIGN IN */}
//           <Link
//             to="/login"
//             className="
//               ml-2 px-5 py-2 rounded-lg
//               bg-purple-600 text-white
//               hover:bg-purple-500
//               hover:scale-105
//               transition-all duration-300
//               shadow-md
//             "
//           >
//             Sign in
//           </Link>

//         </div>
//       </div>

//       <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />
//     </nav>
//   );
// }
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-[9999] bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center">
        
        {/* LEFT : LOGO */}
        <div className="flex items-center gap-3">
          <div
            className={`
              relative w-12 h-12 rounded-2xl
              bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500
              flex items-center justify-center
              shadow-[0_10px_40px_rgba(139,92,246,0.8)]
              ring-1 ring-white/20
              transition-all duration-700
              ${loaded ? "scale-100 rotate-0" : "scale-50 -rotate-180"}
            `}
          >
            <span className="text-white font-extrabold text-xl">{`</>`}</span>
          </div>

          <Link to="/" className="text-2xl font-extrabold text-white">
            Code<span className="text-purple-400">Course</span>
          </Link>
        </div>

        {/* RIGHT : LINKS */}
        <div className="ml-auto flex items-center gap-8 text-lg font-medium">
          <Link to="/" className="text-white hover:text-purple-400 transition">
            Home
          </Link>

          <Link to="/problems" className="text-white hover:text-purple-400 transition">
            Problems
          </Link>

          <Link to="/leaderboard" className="text-white hover:text-purple-400 transition">
            Leaderboard
          </Link>
          <Link to="/about" className="text-white hover:text-purple-400 transition">
            About
          </Link>

          <Link to="/login" className="text-white hover:text-purple-400 transition">
            Login
          </Link>

          {/* SIGN IN */}
          <Link
            to="/login?mode=signin"
            className="ml-4 px-5 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-500 hover:scale-105 transition-all duration-300 shadow-md"
          >
            Sign In
          </Link>

        </div>
      </div>
      
    </nav>
  );
}
