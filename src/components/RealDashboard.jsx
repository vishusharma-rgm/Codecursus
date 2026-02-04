// import { motion } from "framer-motion"
// import { useEffect, useState } from "react"

// const CODE = `
// class ListNode {
//   constructor(val, next = null) {
//     this.val = val
//     this.next = next
//   }
// }

// function reverseLinkedList(head) {
//   let prev = null
//   let curr = head

//   while (curr !== null) {
//     const nextTemp = curr.next
//     curr.next = prev
//     prev = curr
//     curr = nextTemp
//   }

//   return prev
// }
// `

// export default function RealDashboard() {
//   const [typed, setTyped] = useState("")
//   const [finished, setFinished] = useState(false)

//   useEffect(() => {
//     let i = 0
//     const interval = setInterval(() => {
//       setTyped(CODE.slice(0, i))
//       i++
//       if (i > CODE.length) {
//         clearInterval(interval)
//         setFinished(true)
//       }
//     }, 16)

//     return () => clearInterval(interval)
//   }, [])

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.8 }}
//       className="w-full h-full rounded-2xl bg-[#0b0f1a] shadow-[0_0_80px_rgba(168,85,247,0.25)] border border-white/10 overflow-hidden"
//     >
//       {/* TOP BAR */}
//       <div className="h-11 flex items-center justify-between px-4 border-b border-white/10 bg-black/30">
//         <span className="text-xs text-purple-400">
//           JavaScript • Linked List
//         </span>

//         <motion.button
//           animate={{
//             boxShadow: finished
//               ? "0 0 20px rgba(34,197,94,0.8)"
//               : "0 0 0 rgba(0,0,0,0)"
//           }}
//           className="text-xs px-3 py-1 rounded-md bg-green-500/20 text-green-400"
//         >
//           Run ▶
//         </motion.button>
//       </div>

//       {/* MAIN BODY */}
//       <div className="flex h-[calc(100%-44px)]">

//         {/* LEFT SIDEBAR */}
//         <div className="w-48 p-3 border-r border-white/10 text-xs text-white/60 space-y-2">
//           <div className="text-purple-400 font-medium">
//             Reverse Linked List
//           </div>
//           <div>Two Sum</div>
//           <div>LRU Cache</div>
//           <div>Merge K Lists</div>
//           <div>Binary Tree</div>
//         </div>

//         {/* CODE EDITOR */}
//         <div className="flex-1 p-4 font-mono text-[13px] text-green-400 whitespace-pre-wrap relative">
//           {typed}
//           <span className="animate-pulse text-green-300">|</span>
//         </div>

//         {/* RESULT PANEL */}
//         <div className="w-40 p-3 border-l border-white/10 text-xs">
//           <div className="text-green-400 mb-2">Result</div>

//           {finished ? (
//             <motion.ul
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className="space-y-1 text-green-300"
//             >
//               <li>✔ Test case 1</li>
//               <li>✔ Test case 2</li>
//               <li>✔ Test case 3</li>
//               <li>✔ Test case 4</li>
//               <li>✔ Test case 5</li>
//             </motion.ul>
//           ) : (
//             <div className="text-white/40">Running…</div>
//           )}
//         </div>
//       </div>
//     </motion.div>
//   )
// }
// import { useEffect, useRef } from "react";

// export default function RealDashboard() {
//   const ref = useRef();

//   useEffect(() => {
//     let y = 0;
//     const scroll = () => {
//       if (!ref.current) return;
//       y += 0.3;
//       if (y >= ref.current.scrollHeight / 2) y = 0;
//       ref.current.scrollTop = y;
//       requestAnimationFrame(scroll);
//     };
//     scroll();
//   }, []);

//   return (
//     <div
//       ref={ref}
//       className="h-[420px] overflow-hidden text-green-400 text-xs font-mono p-4 bg-black"
//     >
//       {Array.from({ length: 60 }).map((_, i) => (
//         <pre key={i}>
// {`function solve${i}() {
//   console.log("Real scrolling code editor");
// }`}
//         </pre>
//       ))}
//     </div>
//   );
// }
// import { useEffect, useRef } from "react";

// export default function RealDashboard() {
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     const el = scrollRef.current;
//     if (!el) return;

//     let rafId;
//     let scrollPos = 0;

//     const loop = () => {
//       scrollPos += 0.4; // speed (0.2 slow, 0.6 fast)

//       if (scrollPos >= el.scrollHeight - el.clientHeight) {
//         scrollPos = 0;
//       }

//       el.scrollTop = scrollPos;
//       rafId = requestAnimationFrame(loop);
//     };

//     rafId = requestAnimationFrame(loop);

//     return () => cancelAnimationFrame(rafId);
//   }, []);

//   return (
//     <div
//       ref={scrollRef}
//       className="h-[420px] overflow-hidden bg-black text-green-400 text-xs font-mono p-4"
//     >
//       {Array.from({ length: 80 }).map((_, i) => (
//         <pre key={i} className="leading-5">
// {`// Problem ${i + 1}
// function solve${i}() {
//   let left = 0;
//   let right = nums.length - 1;
//   while (left < right) {
//     if (nums[left] + nums[right] === target) {
//       return [left, right];
//     }
//     left++;
//   }
// }`}
//         </pre>
//       ))}
//     </div>
//   );
// }
// import { useEffect, useRef } from "react";

// export default function RealDashboard() {
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     const el = scrollRef.current;
//     if (!el) return;

//     let scrollPos = 0;
//     let rafId;

//     const loop = () => {
//       scrollPos += 0.5; // speed control

//       if (scrollPos >= el.scrollHeight - el.clientHeight) {
//         scrollPos = 0;
//       }

//       el.scrollTop = scrollPos;
//       rafId = requestAnimationFrame(loop);
//     };

//     rafId = requestAnimationFrame(loop);

//     return () => cancelAnimationFrame(rafId);
//   }, []);

//   return (
//     <div
//       ref={scrollRef}
//       className="h-[420px] overflow-auto bg-black text-green-400 text-xs font-mono p-4"
//     >
//       {Array.from({ length: 80 }).map((_, i) => (
//         <pre key={i} className="leading-5">
// {`// Problem ${i + 1}
// function solve${i}() {
//   let left = 0;
//   let right = nums.length - 1;
//   while (left < right) {
//     if (nums[left] + nums[right] === target) {
//       return [left, right];
//     }
//     left++;
//   }
// }`}
//         </pre>
//       ))}
//     </div>
//   );
// }
import { useEffect, useRef } from "react";

export default function RealDashboard() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let scrollPos = 0;
    let rafId;

    const loop = () => {
      scrollPos += 2; // speed control

      if (scrollPos >= el.scrollHeight - el.clientHeight) {
        scrollPos = 0;
      }

      el.scrollTop = scrollPos;
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      ref={scrollRef}
      className="h-full overflow-auto bg-black text-green-400 text-xs font-mono p-4"
    >
      {Array.from({ length: 80 }).map((_, i) => (
        <pre key={i} className="leading-5">
{`// Problem ${i + 1}
function solve${i}() {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    if (nums[left] + nums[right] === target) {
      return [left, right];
    }
    left++;
  }
}`}
        </pre>
      ))}
    </div>
  );
}
