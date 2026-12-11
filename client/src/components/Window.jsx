export default function Window({
  title,
  variant = "pink",
  buttons = 3,
  className = "",
  children,
}) {
  return (
    <section
      className={`window window-${variant} ${className}`}
      aria-label={title}
    >
      <div className="window-bar">
        <p className="window-title">{title}</p>
        <div className="window-buttons" aria-hidden="true">
          {Array.from({ length: buttons }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
      <div className="window-body">{children}</div>
    </section>
  );
}
