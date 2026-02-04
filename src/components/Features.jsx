import { motion } from "framer-motion";

export default function Features() {
  const items = [
    {
      title: "Practice problems that actually appear",
      desc:
        "Not random questions. Carefully curated problems that improve logic and confidence.",
      code: `Input: [2,7,11,15]\nOutput: [0,1]`,
      accent: "from-purple-400 to-indigo-400",
    },
    {
      title: "Write code. Run instantly.",
      desc:
        "No setup, no waiting. Write code and see results immediately in the browser.",
      code: `console.log("Hello Placement 🚀");`,
      accent: "from-cyan-400 to-blue-400",
    },
    {
      title: "Prepare with real intent",
      desc:
        "Built for students preparing for internships, placements, and interviews.",
      code: `Confidence += practice;`,
      accent: "from-pink-400 to-purple-400",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-36 space-y-32">
      {items.map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={`grid md:grid-cols-2 gap-16 items-center ${
            i % 2 !== 0 ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* TEXT SIDE */}
          <div>
            <h3 className="text-3xl font-bold mb-6">
              {f.title}
            </h3>

            <p className="text-gray-300 max-w-md mb-8">
              {f.desc}
            </p>

            <div className="flex items-center gap-3 text-sm text-gray-400">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              Used by students preparing for real placements
            </div>
          </div>

          {/* VISUAL SIDE */}
          <div className="relative glass glow p-6 tilt">
            <div
              className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${f.accent} blur-3xl`}
            />
            <pre className="text-sm text-green-400 leading-relaxed">
{f.code}
            </pre>
          </div>
        </motion.div>
      ))}
    </section>
  );
}
