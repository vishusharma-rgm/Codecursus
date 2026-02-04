export default function Signup() {
  return (
    <div className="w-full max-w-md p-8 bg-white/5 rounded-2xl text-white">
      <h2 className="text-2xl font-bold mb-6">Create Account</h2>
      <input className="w-full mb-4 p-3 rounded bg-black border" placeholder="Name" />
      <input className="w-full mb-4 p-3 rounded bg-black border" placeholder="Email" />
      <input className="w-full mb-4 p-3 rounded bg-black border" placeholder="Password" />
      <button className="w-full bg-purple-600 py-3 rounded-xl">Sign up</button>
    </div>
  );
}
