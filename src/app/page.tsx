import Header from "@/components/Header";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Close Plans</h1>
            <p className="text-sm text-gray-500 mt-1">Track and manage your sales close plans</p>
          </div>
        </div>
        <Dashboard />
      </main>
    </>
  );
}
