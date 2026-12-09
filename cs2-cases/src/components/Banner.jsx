export default function Banner({ title, subtitle, children }) {
  return (
    <section className="banner">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
      {children}
    </section>
  )
}