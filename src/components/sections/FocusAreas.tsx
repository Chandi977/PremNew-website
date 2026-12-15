export function FocusAreas() {
  const focusAreas = [
    { id: "1", title: "Innovation & Technology" },
    { id: "2", title: "Sustainable Manufacturing" },
    { id: "3", title: "Quality & Reliability" },
    { id: "4", title: "Customer Partnerships" },
  ];

  return (
    <section className="focus-areas">
      <div className="container">
        <h2 className="section-heading">Our Focus Areas</h2>

        <ul>
          {focusAreas.map((area) => (
            <li key={area.id} className="focus-item">
              <div className="focus-icon">
                <div className="icon-shape" />
              </div>
              <span className="focus-text">{area.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}