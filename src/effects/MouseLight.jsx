// import { useEffect } from "react";

// export default function MouseLight(){
//   useEffect(()=>{
//     let x=window.innerWidth/2, y=window.innerHeight/2;
//     let tx=x, ty=y, raf;
//     const move=(e)=>{ tx=e.clientX; ty=e.clientY; };
//     const loop=()=>{
//       x+= (tx-x)*0.12; y+=(ty-y)*0.12; // inertia
//       document.documentElement.style.setProperty("--mx", `${x}px`);
//       document.documentElement.style.setProperty("--my", `${y}px`);
//       raf=requestAnimationFrame(loop);
//     };
//     window.addEventListener("mousemove", move);
//     loop();
//     return ()=>{ window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
//   },[]);
//   return <div className="torch" />;
// }
import { useEffect, useState } from "react";

export default function MouseLight() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20"
      style={{
        background: `radial-gradient(
          600px at ${pos.x}px ${pos.y}px,
          rgba(168,85,247,0.15),
          transparent 70%
        )`,
      }}
    />
  );
}
