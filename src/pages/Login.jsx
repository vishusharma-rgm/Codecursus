
// import { useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";

// export default function Login() {
//   const [params] = useSearchParams();
//   const navigate = useNavigate();
//   const mode = params.get("mode") || "signin";

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   function handleSubmit() {
//     setError("");
//     setLoading(true);

//     // fake auth (backend later)
//     setTimeout(() => {
//       setLoading(false);
//       setError("Backend not connected yet");
//     }, 1200);
//   }

//   return (
//     <div className="page min-h-screen flex items-center justify-center relative z-10 px-4 text-white">
//       <div className="w-full max-w-md glass p-8">

//         <h2 className="text-2xl font-bold text-center mb-6">
//           {mode === "signup" ? "Create Account" : "Sign In"}
//         </h2>

//         {error && <p className="error-message">{error}</p>}

//         {/* ===== FORM ===== */}
//         {mode === "signup" && (
//           <input className="input" placeholder="Username" />
//         )}

//         <input
//           className="input"
//           placeholder={
//             mode === "signup" ? "Email address" : "Email or Username"
//           }
//         />

//         <input
//           className="input"
//           type="password"
//           placeholder="Password"
//         />

//         <button
//           disabled={loading}
//           onClick={handleSubmit}
//           className={`primary-btn ${
//             loading ? "opacity-60 cursor-not-allowed" : ""
//           }`}
//         >
//           {loading
//             ? "Please wait..."
//             : mode === "signup"
//             ? "Create Account"
//             : "Sign In"}
//         </button>

//         {/* ===== OAUTH (BOTH MODES) ===== */}
//         <div className="my-6 text-center text-gray-400 text-sm">
//           or continue with
//         </div>

//         <button className="social-btn flex items-center justify-center gap-3">
//           <GoogleIcon />
//           Continue with Google
//         </button>

//         <button className="social-btn flex items-center justify-center gap-3">
//           <GitHubIcon />
//           Continue with GitHub
//         </button>

//         {/* ===== TOGGLE ===== */}
//         <p
//           onClick={() =>
//             navigate(`/login?mode=${mode === "signup" ? "signin" : "signup"}`)
//           }
//           className="mt-6 text-sm text-center text-purple-400 cursor-pointer"
//         >
//           {mode === "signup"
//             ? "Already have an account? Sign In"
//             : "Create a new account"}
//         </p>
//       </div>
//     </div>
//   );
// }

// /* ===== SVG ICONS ===== */

// function GoogleIcon() {
//   return (
//     <svg width="20" height="20" viewBox="0 0 48 48">
//       <path
//         fill="#EA4335"
//         d="M24 9.5c3.54 0 6.72 1.22 9.22 3.6l6.9-6.9C35.9 2.38 30.4 0 24 0 14.64 0 6.6 5.38 2.72 13.22l8.02 6.22C12.6 13.02 17.9 9.5 24 9.5z"
//       />
//       <path
//         fill="#4285F4"
//         d="M46.1 24.5c0-1.64-.15-3.22-.43-4.75H24v9h12.4c-.54 2.9-2.16 5.36-4.6 7.04l7.1 5.52c4.14-3.82 6.6-9.46 6.6-16.8z"
//       />
//       <path
//         fill="#FBBC05"
//         d="M10.74 28.44a14.5 14.5 0 010-8.88l-8.02-6.22a23.99 23.99 0 000 21.32l8.02-6.22z"
//       />
//       <path
//         fill="#34A853"
//         d="M24 48c6.4 0 11.9-2.1 15.86-5.7l-7.1-5.52c-1.98 1.34-4.5 2.14-8.76 2.14-6.1 0-11.4-3.52-13.26-8.44l-8.02 6.22C6.6 42.62 14.64 48 24 48z"
//       />
//     </svg>
//   );
// }

// function GitHubIcon() {
//   return (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
//       <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.02c-3.34.73-4.04-1.6-4.04-1.6-.54-1.36-1.32-1.72-1.32-1.72-1.08-.74.08-.72.08-.72 1.2.08 1.82 1.22 1.82 1.22 1.06 1.82 2.78 1.3 3.46 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.46-1.34-5.46-5.96 0-1.32.46-2.38 1.22-3.22-.12-.3-.54-1.52.12-3.16 0 0 1-.32 3.3 1.22a11.4 11.4 0 016 0C17.3 5.3 18.3 5.62 18.3 5.62c.66 1.64.24 2.86.12 3.16.76.84 1.22 1.9 1.22 3.22 0 4.64-2.8 5.66-5.48 5.96.44.38.82 1.1.82 2.22v3.28c0 .32.22.7.84.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
//     </svg>
//   );
// }
// import { useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import { API_BASE } from "../config"; // 👈 VERY IMPORTANT

// export default function Login() {
//   const [params] = useSearchParams();
//   const navigate = useNavigate();
//   const mode = params.get("mode") || "signin";

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   async function handleSubmit() {
//     setError("");
//     setLoading(true);

//     try {
//       const res = await fetch(`${API_BASE}/api/auth/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           email,
//           password,
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Login failed");
//       }

//       // ✅ SUCCESS
//       localStorage.setItem("token", data.token);
//       console.log("LOGIN SUCCESS:", data);

//       navigate("/"); // ya dashboard route
//     } catch (err) {
//       console.error(err);
//       setError("Backend not connected");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="page min-h-screen flex items-center justify-center relative z-10 px-4 text-white">
//       <div className="w-full max-w-md glass p-8">
//         <h2 className="text-2xl font-bold text-center mb-6">
//           {mode === "signup" ? "Create Account" : "Sign In"}
//         </h2>

//         {error && (
//           <p className="mb-4 text-red-400 text-sm text-center">{error}</p>
//         )}

//         {/* EMAIL */}
//         <input
//           className="input"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         {/* PASSWORD */}
//         <input
//           className="input"
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         {/* BUTTON */}
//         <button
//           disabled={loading}
//           onClick={handleSubmit}
//           className={`primary-btn w-full ${
//             loading ? "opacity-60 cursor-not-allowed" : ""
//           }`}
//         >
//           {loading ? "Please wait..." : "Sign In"}
//         </button>

//         {/* TOGGLE */}
//         <p
//           onClick={() =>
//             navigate(`/login?mode=${mode === "signup" ? "signin" : "signup"}`)
//           }
//           className="mt-6 text-sm text-center text-purple-400 cursor-pointer"
//         >
//           {mode === "signup"
//             ? "Already have an account? Sign In"
//             : "Create a new account"}
//         </p>
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_BASE } from "../config";

/**
 * NOTE:
 * - Email/Password → backend se connect
 * - Google/GitHub → UI ready (backend later)
 * - Abhi auth FAKE hai, flow REAL hai
 */

export default function Login() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const mode = params.get("mode") || "signin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    setError("");
    if (password.length < 3) {
  setError("Invalid email or password");
  setLoading(false);
  return;
}


    // basic frontend validation
    if (!email || !password) {
      setError("Please enter email and password");
      return;
      
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // success (FAKE AUTH FOR NOW)
      localStorage.setItem("token", data.token);
      console.log("LOGIN SUCCESS:", data);

      navigate("/"); // home / dashboard
    } catch (err) {
      console.error(err);
      setError("Backend not connected");
    } finally {
      setLoading(false);
    }
  }

  // ===== OAuth HANDLERS (UI READY, BACKEND LATER) =====
  function handleGoogleLogin() {
    alert("Google login coming soon 🚧");
  }

  function handleGitHubLogin() {
    alert("GitHub login coming soon 🚧");
  }

  return (
    <div className="page min-h-screen flex items-center justify-center px-4 text-white">
      <div className="w-full max-w-md glass p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          {mode === "signup" ? "Create Account" : "Sign In"}
        </h2>

        {error && (
          <p className="mb-4 text-red-400 text-sm text-center">{error}</p>
        )}

        {/* EMAIL */}
        <input
          className="input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        

        {/* LOGIN BUTTON */}
        <button
          disabled={loading}
          onClick={handleSubmit}
          className={`primary-btn w-full ${
            loading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Please wait..." : "Sign In"}
        </button>

        {/* OAUTH DIVIDER */}
        <div className="my-6 text-center text-gray-400 text-sm">
          or continue with
        </div>

        {/* GOOGLE */}
        <button
          onClick={handleGoogleLogin}
          className="social-btn flex items-center justify-center gap-3 w-full mb-3"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        {/* GITHUB */}
        <button
          onClick={handleGitHubLogin}
          className="social-btn flex items-center justify-center gap-3 w-full"
        >
          <GitHubIcon />
          Continue with GitHub
        </button>

        {/* TOGGLE MODE */}
        <p
          onClick={() =>
            navigate(`/login?mode=${mode === "signup" ? "signin" : "signup"}`)
          }
          className="mt-6 text-sm text-center text-purple-400 cursor-pointer"
        >
          {mode === "signup"
            ? "Already have an account? Sign In"
            : "Create a new account"}
        </p>
      </div>
    </div>
  );
}

/* ===== ICONS ===== */

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.72 1.22 9.22 3.6l6.9-6.9C35.9 2.38 30.4 0 24 0 14.64 0 6.6 5.38 2.72 13.22l8.02 6.22C12.6 13.02 17.9 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.1 24.5c0-1.64-.15-3.22-.43-4.75H24v9h12.4c-.54 2.9-2.16 5.36-4.6 7.04l7.1 5.52c4.14-3.82 6.6-9.46 6.6-16.8z"
      />
      <path
        fill="#FBBC05"
        d="M10.74 28.44a14.5 14.5 0 010-8.88l-8.02-6.22a23.99 23.99 0 000 21.32l8.02-6.22z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.4 0 11.9-2.1 15.86-5.7l-7.1-5.52c-1.98 1.34-4.5 2.14-8.76 2.14-6.1 0-11.4-3.52-13.26-8.44l-8.02 6.22C6.6 42.62 14.64 48 24 48z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.02c-3.34.73-4.04-1.6-4.04-1.6-.54-1.36-1.32-1.72-1.32-1.72-1.08-.74.08-.72.08-.72 1.2.08 1.82 1.22 1.82 1.22 1.06 1.82 2.78 1.3 3.46 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.46-1.34-5.46-5.96 0-1.32.46-2.38 1.22-3.22-.12-.3-.54-1.52.12-3.16 0 0 1-.32 3.3 1.22a11.4 11.4 0 016 0C17.3 5.3 18.3 5.62 18.3 5.62c.66 1.64.24 2.86.12 3.16.76.84 1.22 1.9 1.22 3.22 0 4.64-2.8 5.66-5.48 5.96.44.38.82 1.1.82 2.22v3.28c0 .32.22.7.84.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}
