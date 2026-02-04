// import { motion } from "framer-motion";

// const companies = [
//   "Google",
//   "Amazon",
//   "Microsoft",
//   "Meta",
//   "Apple",
//   "Netflix",
//   "Uber",
//   "Stripe",
// ];

// export default function TrustSection() {
//   return (
//     <section className="max-w-6xl mx-auto px-6 py-32 text-center">
      
//       {/* TRUST COPY */}
//       <motion.p
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.6 }}
//         className="text-gray-300 text-lg max-w-3xl mx-auto mb-16"
//       >
//          At CodeCampus ,our mission is to empower college coders with practical coding skills that make a real difference.
//          We have a sizable repository of interview resources and practice problems that have been used by students to crack placements at top tech companies.
        

//       </motion.p>

//       {/* LOGO ROW */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.8 }}
//         className="flex flex-wrap items-center justify-center gap-x-14 gap-y-10"
//       >
//         {companies.map((name, i) => (
//           <span
//             key={i}
//             className="text-gray-400 text-xl font-semibold tracking-wide opacity-70 hover:opacity-100 transition"
//           >
//             {name}
//           </span>
//         ))}
//         <motion.p
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.6 }}
//         className="text-gray-300 text-lg max-w-3xl mx-auto mb-16"
//       >
//         if you are passionate about tackling and cracking placements at these companies, you're on the right track!
//       </motion.p>
//       </motion.div>

//       {/* SUBTEXT */}
//       <p className="mt-14 text-sm text-gray-500">
//         Logos shown for familiarity and inspiration.
//       </p>
//     </section>
//   );
// }
import { FaGoogle, FaAmazon, FaMicrosoft, FaApple } from "react-icons/fa";
import { SiMeta, SiNetflix } from "react-icons/si";
import { motion } from "framer-motion";

export default function TrustSection() {
  const logos = [
    <FaGoogle />,
    <FaAmazon />,
    <FaMicrosoft />,
    <SiMeta />,
    <FaApple />,
    <SiNetflix />,
  ];

  return (
    <section className="max-w-6xl mx-auto pt-12 pb-20 text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-gray-300 text-lg max-w-3xl mx-auto mb-10 leading-relaxed"
      >
        At CodeCampus, our mission is to empower college coders with practical coding skills that make a real difference.
        We have a sizable repository of interview resources and practice problems that have been used by students to crack placements at top tech companies.
      </motion.p>

      <div className="flex flex-wrap justify-center items-center gap-14 text-gray-400 text-5xl opacity-70">
        {logos.map((Icon, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.15, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {Icon}
          </motion.div>
        ))}
      </div>
      
      <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />

      <p className="mt-14 text-sm text-gray-500">
       if you are passionate about tackling and cracking placements at these companies, you're on the right track!
      </p>
    </section>
  );
}
