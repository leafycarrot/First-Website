export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-white">
      <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
        Anthony Hou
      </h1>
      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700 transition-colors"
        >
          View Work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
        >
          Contact
        </a>
      </div>
    </div>
  );
}
