const Title = ({ text1, text2, eyebrow = "Curated Edit", subtitle = "" }) => {
  return (
    <div className="section-heading-wrap">
      <div className="section-eyebrow-row">
        <span className="section-eyebrow-line" />
        <span className="section-eyebrow">{eyebrow}</span>
        <span className="section-eyebrow-line" />
      </div>
      <h2 className="section-heading">
        {text1}{" "}
        <em className="italic" style={{ color: "var(--color-accent)" }}>
          {text2}
        </em>
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <span className="section-divider" />
    </div>
  );
};

export default Title;
