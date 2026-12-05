const directions = [
  ["Плавание", "swimming.webp"],
  ["Йога", "yoga.webp"],
  ["Теннис", "tennis.webp"],
  ["Силовая тренировка", "strength.webp"]
]

export default function HomePage({ user }) {
  return (
    <>
      <section className="grid cols-2 home-hero">
        <img className="hero-image" src="/images/home-hero.webp" alt="" />
        <div className="hero-content stack">
          <h1>СпортРитм</h1>
          <p>Выберите направление и запишитесь на занятия.</p>
          <a className="btn" href={user ? "/new" : "/login?next=/new"}>
            Оформить заявку
          </a>
        </div>
      </section>
      <section className="stack">
        <h2>Направления</h2>
        <div className="grid cols-2">
          {directions.map(([name, image]) => (
            <article className="card stack" key={name}>
              <img className="card-image" src={"/images/" + image} alt="" />
              <h3>{name}</h3>
              <a href={user ? "/new" : "/login?next=/new"}>Записаться</a>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}