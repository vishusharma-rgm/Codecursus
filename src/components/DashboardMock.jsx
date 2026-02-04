export default function RealDashboard() {
  return (
    <div className="w-full h-full bg-[#0b0f1a] rounded-xl overflow-hidden text-white text-sm">

      {/* TOP BAR */}
      <div className="h-10 px-4 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="text-xs bg-white/10 px-2 py-1 rounded">JavaScript</span>
          <span className="text-white/40">Linked List</span>
        </div>
        <button className="bg-green-500/20 text-green-400 px-3 py-1 rounded">
          Run ▶
        </button>
      </div>

      {/* MAIN AREA */}
      <div className="flex h-[calc(100%-40px)]">

        {/* LEFT SIDEBAR */}
        <div className="w-44 border-r border-white/10 p-3 space-y-2 text-white/60">
          <div className="text-xs uppercase text-white/30">Problems</div>
          <div>Two Sum</div>
          <div className="text-purple-400">Reverse Linked List</div>
          <div>LRU Cache</div>
          <div>Binary Search</div>
        </div>

        {/* CODE EDITOR */}
        <div className="flex-1 p-4 font-mono text-[13px] leading-6 text-green-400">
{`class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

function reverseLinkedList(head) {
  let prev = null
  let curr = head

  while (curr !== null) {
    const nextTemp = curr.next
    curr.next = prev
    prev = curr
    curr = nextTemp
  }

  return prev
}`}
        </div>

        {/* RESULT PANEL */}
        <div className="w-40 border-l border-white/10 p-3 text-xs">
          <div className="text-green-400 mb-2">✔ All test cases passed</div>
          <div className="text-white/50">Runtime: 72 ms</div>
          <div className="text-white/50">Memory: 41.3 MB</div>
        </div>

      </div>
    </div>
  )
}
