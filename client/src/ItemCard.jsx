const imageNames = new Map([
  ["Плавание", "swimming.webp"],
  ["Йога", "yoga.webp"],
  ["Теннис", "tennis.webp"],
  ["Силовая тренировка", "strength.webp"]
])

export default function ItemCard({ item, children }) {
  const image = imageNames.get(item.title)

  return (
    <article className="card item-card">
      <img className="card-cover" src={"/images/" + image} alt="" />
      <div className="card-body">
        {children}
      </div>
    </article>
  )
}