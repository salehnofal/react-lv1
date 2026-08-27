import Section from '../components/Section.jsx';

export default function Challenge06DynamicProductList() {
  const products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Mouse', price: 40 },
    { id: 3, name: 'Keyboard', price: 90 },
  ];

  return (
    <Section title=" Product List" description="this is our product">
      <div className="list">
        {products.map((product) => (
          <div className="list-item" key={product.id}>
            <strong>{product.name}</strong>
            <span>${product.price}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
