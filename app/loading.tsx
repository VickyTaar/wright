export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-8 h-8 rounded-full border-2 border-[#E5E7EB] border-t-[#0047FF] animate-spin"
          aria-hidden="true"
        />
        <p className="text-[13px] font-mono font-medium uppercase tracking-widest text-[#0047FF]">
          Loading Barbon
        </p>
      </div>
    </div>
  );
}
