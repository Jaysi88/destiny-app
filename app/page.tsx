export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">
        Next Wave Fusion – Destiny App
      </h1>

      <p className="text-lg mb-10 text-center max-w-xl">
        Discover your life path, purpose, love, career, and destiny using advanced destiny analysis.
      </p>

      <button className="bg-white text-black px-6 py-3 rounded-xl hover:bg-gray-200 transition">
        Get Your Free Reading
      </button>

      <footer className="mt-16 text-sm text-gray-400">
        Developed by Next Wave Fusion
      </footer>
    </main>
  );
}
