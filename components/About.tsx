export default function About() {
  return (
    <div className="py-24 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">About</h2>
      <div className="flex flex-col sm:flex-row gap-10 items-start">
        <div className="w-32 h-32 rounded-full bg-gray-200 shrink-0" />
        <p className="text-lg text-gray-600 leading-relaxed">
          Computing Science student at Simon Fraser University with a background
          in teaching and coaching. Over the past few years I&apos;ve instructed
          programming camps at UBC Geering Up, tutored high-school math
          one-on-one, and coached competitive swimmers at Pacific Sea Wolves
          &mdash; all work that comes down to breaking complex ideas into clear,
          approachable steps. I bring the same mindset to software: Project
          Periodic, an educational chemistry game, grew out of exactly that
          instinct.
        </p>
      </div>
    </div>
  );
}
