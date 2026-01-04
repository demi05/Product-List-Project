import { useEffect, useState } from 'react';
import { getProducts } from '../services/api';
import './css/ProductList.css'; 

const ProductList = ({ onProductClick }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const result = await getProducts();
      if (result && Array.isArray(result.data)) {
        setProducts(result.data); 
      } else {
        setProducts([]);
      }
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-container">Loading products...</div>;
  if (error) return <div className="error-container">{error}</div>;

  return (
    <div className="product-grid">
      {(products || []).map((product) => (
        <div 
          key={product.id} 
          className="product-card"
          onClick={() => onProductClick(product.id)}
        >
          <div className="image-container">
            <img 
              src={product.images ? product.images : 'https://placehold.co/200x200?text=No+Image'} 
              alt={product.name}
              onError={(e) => { e.target.src = 'https://placehold.co/200x200?text=Error'; }}
            />
          </div>
          <div className="card-details">
            <h3 title={product.name}>{product.name}</h3>
            <div className="card-footer">
               <span className="price">${product.price}</span>
               {product.category && <span className="category-tag">{product.category}</span>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;