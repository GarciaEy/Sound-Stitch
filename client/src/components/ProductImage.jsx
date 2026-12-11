const TINTS = ["pink", "aqua", "lime", "lemon"];

export default function ProductImage({ product, index = 0 }) {
  if (product.image) {
    return (
      <img src={product.image} alt={product.name} className="product-img" />
    );
  }

  return (
    <div
      className={`product-img product-placeholder tint-${TINTS[index % TINTS.length]}`}
      role="img"
      aria-label={`${product.name} (photo coming soon)`}
    >
      <span>{product.category}</span>
    </div>
  );
}
