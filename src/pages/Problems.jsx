export default function Problems() {
  return (
    <div className="max-w-6xl mx-auto mt-40 text-white">
      <h1 className="text-3xl font-bold mb-6">Problems</h1>
      <div className="grid gap-4">
        {["Two Sum", "Binary Search", "Longest Substring"].map((p) => (
          <div
            key={p}
            className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}
