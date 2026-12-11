const TechSpecGrid = () => {
  const specs = [
    {
      category: "Backend Engine",
      title: "FastAPI & Async python",
      details:
        "High-performance non-blocking async endpoint handlers utilizing pydantic validation shemas.",
    },
    {
      category: "persistence Layer",
      title: "SQLAchemy 2.0 & postgreSQL",
      details:
        "Fully asynchronous database sessions with automated schemas migration pipelines powered by Alembic.",
    },
    {
      category: "Frontend Runtime",
      title: "React & Tailwind CSS",
      details:
        "Compositor-driven UI design built with utility-first CSS and optimized production bundle splits.",
    },
  ];
  return (
    <section
      id="architecture"
      className="py-24 px-6 max-w-7xl mx-auto border-t border-dark-border"
    >
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-3">
          under The Hood
        </h2>
        <p className="text-3xl sn:text-4xl font-extrabold text-white tracking-tight">
          Modern technology stack architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {specs.map((item, id) => (
          <div
            key={id}
            className="bg-dark-card border border-dark-border rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="text-xs font-bold text-brand-accent uppercase tracking-wider mb-2">
              {item.category}
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              {item.title}
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.details}
              </p>
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechSpecGrid;
