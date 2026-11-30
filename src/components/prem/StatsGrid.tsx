export function StatsGrid() {
  const stats = [
    {
      value: "5+",
      label: "Decades of Manufacturing",
      description: "Years of industrial expertise and continuous growth.",
    },
    {
      value: "4",
      label: "Manufacturing Units",
      description: "Strategically located production facilities across North India.",
    },
    {
      value: "Multiple",
      label: "Product Categories",
      description: "Diverse range of packaging and industrial solutions.",
    },
    {
      value: "Diverse",
      label: "Industry Segments",
      description: "Serving a wide spectrum of industries nationwide.",
    },
  ];

  return (
    <section className="growth-numbers">
      <div className="container">
        <div className="growth-stats">
          <div className="stats-row">
            <div className="stat">
              <span className="value">{stats[0].value}</span>
              <span className="label">{stats[0].label}</span>
            </div>
            <div className="stat">
              <span className="value">{stats[1].value}</span>
              <span className="label">{stats[1].label}</span>
            </div>
          </div>
          <div className="stats-row">
            <div className="stat">
              <span className="value">{stats[2].value}</span>
              <span className="label">{stats[2].label}</span>
            </div>
            <div className="stat">
              <span className="value">{stats[3].value}</span>
              <span className="label">{stats[3].label}</span>
            </div>
          </div>
        </div>

        <div className="growth-image">
          <img
            src="/img/about/right.jpg"
            alt="Prem Industries manufacturing facility - industrial operations"
            width={800}
            height={600}
            loading="lazy"
            className="facility-img"
          />
        </div>
      </div>
    </section>
  );
}