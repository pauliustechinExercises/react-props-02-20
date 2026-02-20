import './App.css';
import ProductCard from './components/ProductCards';

  const products = [
    {
    productId: 1,
    title: "Shoes",
    price: 100,
    onSale: true
    },
    {
    productId: 2,
    title: "T-shirt",
    price: 20,
    onSale: false
    },
    {
    productId: 3,
    title: "Jeans",
    price: 100,
    onSale: true
    },
]

function App() {

  return (
    <ProductCard products={products} />
  );
}

export default App
