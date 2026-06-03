export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background that will scroll behind the navbar */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/40 to-slate-950" />
      
      <div className="relative z-10 p-8 pt-24 text-white">
        <h1 className="text-4xl font-bold text-emerald-500">Home Page</h1>
        <p className="text-slate-400 mt-2 max-w-xl">
          Scroll down to see the frosted glass effect in action. The navbar will blur whatever passes behind it.
        </p>
        {/* Make the page taller so you can actually scroll */}
        <div className="h-[200vh]"></div>
      </div>
    </div>
  );
}