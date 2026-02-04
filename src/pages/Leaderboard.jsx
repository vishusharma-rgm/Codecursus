export default function Leaderboard() {
  return (
    <div className="max-w-4xl mx-auto mt-40 text-white">
      <h1 className="text-3xl font-bold mb-6">Leaderboard</h1>
      <div className="space-y-3">
        {["Aman", "Rohit", "Neha"].map((u, i) => (
          <div key={u} className="flex justify-between bg-white/5 p-4 rounded-xl">
            <span>#{i + 1} {u}</span>
            <span>{100 - i * 10} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
}
