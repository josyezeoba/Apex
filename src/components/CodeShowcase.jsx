const CodeShowcase = () => {
  return (
    <section
      id="workflow"
      className="py-24 px-6 bg-[#0]a0f24] relative overflow-hidden border-t border-indigo-900/40"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#312e81_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none"></div>

      <div className="maxx-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/80 border border-indigo-800/60 ps-3 py-1 rounded-full">
              Developer First Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-6 mb-6 tracking-tight leading-tight">
              Simple REST & Async integration.
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-8">
              Initialize non-blocking execution pipelines with minmal
              boilerplate. Native integration for pydanctic schemas, JWT
              authentication tokens, and automatic OpenAPI generation.
            </p>

            <ul className="space-y-3 text-sm text-gray-300 font-medium">
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                  ✓
                </span>
                Fully asynchronous runtime execution
              </li>

              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                  ✓
                </span>
                Type-safe ORM models via SQLALchemy 2.0
              </li>

              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                  ✓
                </span>
                Built-in rate limiting &amp; CORS middleware
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodeShowcase;
