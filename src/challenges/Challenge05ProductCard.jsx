import Section from '../components/Section.jsx';
import laptopImg from '../images/laptop.jpg';
import mouseImg from '../images/mouse.jpg';
import keyboardImg from '../images/keyboard.jpg';

function ProductCard({ name, price, image, category, inStock }) {
  return (
    <article className="product-card">
      <img src={image} alt={name} />
      <div>
        <h3>{name}</h3>
        <p>${price}</p>
        <p>{category}</p>
        <span className={inStock ? 'badge success' : 'badge danger'}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
    </article>
  );
}

export default function Challenge05ProductCard() {
  const products = [
  {
    id: 1,
    name: 'Laptop',
    price: 1200,
    image: laptopImg,
    category: 'Computers',
    inStock: true
  },
  {
    id: 2,
    name: 'Mouse',
    price: 40,
    image: mouseImg,
    category: 'Accessories',
    inStock: true
  },
  {
    id: 3,
    name: 'Keyboard',
    price: 90,
    image: keyboardImg,
    category: 'Accessories',
    inStock: false
  }
];

  return (
    <Section title="Challenge 5 — Reusable Product Card" description="Reusable ProductCard using all required props.">
      <div className="grid">
        {products.map((product) => <ProductCard key={product.id} {...product} />)}
      </div>
    </Section>
  );
}
