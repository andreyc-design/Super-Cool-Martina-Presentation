export const dryCodeExamples = {
    bad: `function ProductCard({ price }: { price: number }) {
  return (
    <div>
      <p>{price.toFixed(2)} грн</p>
    </div>
  );
}

function CartItem({ price }: { price: number }) {
  return (
    <div>
      <span>{price.toFixed(2)} грн</span>
    </div>
  );
}`,

    good: `function formatPrice(price: number): string {
  return \`\${price.toFixed(2)} грн\`;
}

function ProductCard({ price }: { price: number }) {
  return <p>{formatPrice(price)}</p>;
}

function CartItem({ price }: { price: number }) {
  return <span>{formatPrice(price)}</span>;
}`,
};