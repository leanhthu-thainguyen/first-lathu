import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import classNames from 'classnames/bind';
import styles from './ShopifyProducts.module.css';

const cx = classNames.bind(styles);

const SHOP_DOMAIN = "cfhjyy-p6.myshopify.com";
const API_URL = `https://${SHOP_DOMAIN}/api/2024-07/graphql.json`;
const STOREFRONT_TOKEN = "5ddd3d844caa66d6983a6cfe924cfd8b";

const ShopifyProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN,
          },
          body: JSON.stringify({
            query: `
              {
                products(first: 5) {
                  edges {
                    node {
                      id
                      title
                      description
                      images(first: 1) {
                        edges {
                          node {
                            url
                          }
                        }
                      }
                    }
                  }
                }
              }
            `,
          }),
        });
        const data = await response.json();
        const items = data.data.products.edges.map((edge) => edge.node);
        setProducts(items);
      } catch (err) {
        setError("Failed to load products");
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className={cx('products-container')}>
      {loading && (
        <motion.div
          className={cx('loading')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          Loading products...
        </motion.div>
      )}
      {error && (
        <motion.div
          className={cx('error')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {error}
        </motion.div>
      )}
      <AnimatePresence>
        {!loading && !error && (
          <motion.div
            className={cx('products-grid')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className={cx('product-card')}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={product.images.edges[0]?.node.url || 'placeholder.jpg'}
                  alt={product.title}
                  className={cx('product-image')}
                />
                <div className={cx('product-info')}>
                  <h3 className={cx('product-title')}>{product.title}</h3>
                  <p className={cx('product-description')}>
                    {product.description.slice(0, 100)}...
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShopifyProducts;