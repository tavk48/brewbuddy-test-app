export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-amber-100 p-8">
      <div className="bg-white rounded-2xl shadow-xl p-12 max-w-md text-center">
        <h1 className="text-6xl mb-4">🍺</h1>
        <h2 className="text-3xl font-bold text-amber-600 mb-2">BrewBuddy</h2>
        <p className="text-slate-600 mb-6">Track your fermentation journey</p>
        <div className="border-t border-slate-200 pt-6">
          <p className="text-2xl font-bold text-slate-800">Hello World!</p>
          <p className="text-sm text-slate-500 mt-2">Test App — Pain Point #60</p>
          <p className="text-xs text-slate-400 mt-1">Managing homebrewing recipes and batches</p>
        </div>
        <div className="mt-8 flex gap-2 justify-center">
          <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">Score: 25</span>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">Status: test</span>
        </div>
      </div>
    </main>
  );
}