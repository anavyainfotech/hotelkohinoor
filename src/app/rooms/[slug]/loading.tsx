export default function RoomDetailLoading() {
  return (
    <div className="min-h-screen bg-white">
      <div className="h-20 border-b border-neutral-100 bg-white" />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="h-8 w-64 rounded bg-neutral-100 animate-pulse" />
        <div className="mt-6 h-72 sm:h-96 md:h-[480px] rounded bg-neutral-100 animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          <div className="lg:col-span-8 space-y-4">
            <div className="h-40 rounded bg-neutral-100 animate-pulse" />
            <div className="h-44 rounded bg-neutral-100 animate-pulse" />
          </div>
          <div className="lg:col-span-4 h-80 rounded bg-neutral-100 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
