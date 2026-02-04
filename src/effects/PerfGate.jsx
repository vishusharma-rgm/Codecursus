import { useEffect } from "react";

export default function PerfGate({ children }){
  useEffect(()=>{
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce){
      document.documentElement.classList.add("reduce-motion");
    }
    const vis=()=>{ document.documentElement.style.setProperty(
      "--paused", document.hidden ? "1":"0"
    );};
    document.addEventListener("visibilitychange", vis);
    return ()=>document.removeEventListener("visibilitychange", vis);
  },[]);
  return children;
}
