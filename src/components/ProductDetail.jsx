import { useEffect, useState } from 'react';
import { getProductById } from '../services/api';
import './css/ProductDetail.css';

const ProductDetail = ({ productId, onBack }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const data = await getProductById(productId);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch product details.");
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchDetail();
    } else {
      setLoading(false);
      setError("No product ID provided");
    }
  }, [productId]);

  if (loading) return <div className="loading-container">Loading details...</div>;
  if (error) return <div className="error-container">{error}</div>;
  if (!product) return null;

  return (
    <div className="detail-container">
      {/* 1. Using className instead of style={styles.backBtn} */}
      <button onClick={onBack} className="back-btn">
        ← Back to List
      </button>
      
      <div className="detail-card">
        <div className="image-section">
          <img 
            src={product.images || 'https://placehold.co/400x400?text=No+Image'} 
            alt={product.name}
            className="detail-image"
            onError={(e) => { e.target.src = 'https://placehold.co/400x400?text=Error'; }}
          />
        </div>
        
        <div className="info-section">
          <h2 className="detail-title">{product.name}</h2>
          <span className="detail-category">{product.category}</span>
          
          <h3 className="detail-price">${product.price}</h3>
          
          <label className="description-label">Description:</label>
          <p className="detail-description">{product.description}</p>
          
          <div className="detail-meta">
            <p><strong>Quantity:</strong> {product.quantity}</p>
            <p><strong>ID:</strong> {product.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;