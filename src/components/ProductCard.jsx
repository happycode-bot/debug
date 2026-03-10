import React from 'react';

function ProductCard({ product }) {
  const getCategoryColor = (category) => {
    switch (category) {
      case 'Electronics': return { bg: 'rgba(99, 102, 241, 0.15)', text: '#818cf8', border: 'rgba(99, 102, 241, 0.3)' };
      case 'Clothing': return { bg: 'rgba(244, 114, 182, 0.15)', text: '#f472b6', border: 'rgba(244, 114, 182, 0.3)' };
      case 'Home': return { bg: 'rgba(52, 211, 153, 0.15)', text: '#34d399', border: 'rgba(52, 211, 153, 0.3)' };
      default: return { bg: 'rgba(148, 163, 184, 0.15)', text: '#94a3b8', border: 'rgba(148, 163, 184, 0.3)' };
    }
  };

  const categoryColor = getCategoryColor(product.category);

  return (
    <div className="product-card">
      <div className="product-card-header">
        <span
          className="category-badge"
          style={{
            backgroundColor: categoryColor.bg,
            color: categoryColor.text,
            border: `1px solid ${categoryColor.border}`,
          }}
        >
          {product.category}
        </span>
      </div>
      <h3 className="product-name">{product.name}</h3>
      <div className="product-price">₹{product.price.toLocaleString('en-IN')}</div>
    </div>
  );
}

export default ProductCard;
