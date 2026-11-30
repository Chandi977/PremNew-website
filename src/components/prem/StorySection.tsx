export function StorySection() {
  const storyContent = [
    "Established in 1966, Prem Industries India Limited began its journey with a commitment to innovation, quality and customer satisfaction.",
    "Over the decades, the company has evolved from its packaging manufacturing roots into a diversified industrial manufacturing group.",
    "Through continuous investment in advanced technology, skilled manpower and modern production infrastructure, Prem Industries has expanded its capabilities across packaging, injection moulding, sheet metal and engineering solutions.",
    "Today, the company continues to focus on manufacturing excellence, operational efficiency, reliable partnerships and sustainable growth, serving diverse industrial requirements.",
  ];

  return (
    <section className="story-section">
      <div className="container">
        <h2 className="section-heading">The Prem Industries Story</h2>

        <div className="content">
          {storyContent.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}