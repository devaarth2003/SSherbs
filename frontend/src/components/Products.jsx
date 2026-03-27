import React, { useEffect, useRef } from 'react';
import './Products.css';
import hairOilImg from '../assets/hair_oil.png';
import faceSerumImg from '../assets/face_serum.png';

const collections = [
  {
    id: 'hair-care',
    title: 'Botanical Hair Care',
    description: 'Nourishing botanical formulations for your scalp and strands.',
    products: [
      { id: 11, name: 'Advanced Restorative Oil', price: '₹2,800', image: hairOilImg, badge: 'Bestseller' },
      { id: 12, name: 'Herbal Cleansing Powder', price: '₹1,500', image: hairOilImg, badge: '' },
      { id: 13, name: 'Rosemary Stimulating Serum', price: '₹2,100', image: hairOilImg, badge: 'Trending' }
    ]
  },
  {
    id: 'skin-care',
    title: 'Skin Rituals',
    description: 'Potent elixirs for a luminous, protected complexion.',
    products: [
      { id: 21, name: 'Luminous Brightening Elixir', price: '₹3,500', image: faceSerumImg, badge: 'New' },
      { id: 22, name: 'Radiance Bath Infusion', price: '₹1,800', image: faceSerumImg, badge: '' },
      { id: 23, name: 'Clarifying Clay Mask', price: '₹2,200', image: faceSerumImg, badge: '' }
    ]
  },
  {
    id: 'combos',
    title: 'Curated Combos',
    description: 'Harmonious pairings for complete holistic care.',
    products: [
      { id: 31, name: 'The Complete Restoration Set', price: '₹5,500', image: hairOilImg, badge: 'Value Set' },
      { id: 32, name: 'Glow & Nourish Duo', price: '₹4,800', image: faceSerumImg, badge: 'Popular' }
    ]
  }
];

const Products = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.product-anim');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="products-section" id="products" ref={sectionRef}>
      <div className="container">
        
        {collections.map((collection, collectionIdx) => (
          <div className="collection-segment" key={collection.id} id={collection.id}>
            <div className="collection-header product-anim">
              <span className="collection-number">0{collectionIdx + 1}</span>
              <div className="collection-title-wrapper">
                <h2>{collection.title}</h2>
              </div>
            </div>
            
            <div className="products-grid">
              {collection.products.map((product, index) => (
                <div className="product-card product-anim" style={{transitionDelay: `${index * 0.15}s`}} key={product.id}>
                  <div className="product-image-container">
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <img src={product.image} alt={product.name} className="product-image" />
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <span className="product-price">{product.price}</span>
                    <div className="product-actions">
                      <button className="btn-add-cart">Add to Cart</button>
                      <button className="btn-buy-now">Buy Now</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        
      </div>
    </section>
  );
};

export default Products;
