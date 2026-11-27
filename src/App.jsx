import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import AnnouncementBar from './components/AnnouncementBar';
import CartDrawer from './components/CartDrawer';
import FloatingContactButton from './components/FloatingContactButton';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { LanguageProvider } from './context/LanguageContext';
import { products } from './data/products';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ArticlesPage from './pages/ArticlesPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductsPage from './pages/ProductsPage';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(product, quantity = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.stock !== undefined
                    ? Math.min(item.stock, item.quantity + quantity)
                    : item.quantity + quantity,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          ...product,
          quantity:
            product.stock !== undefined
              ? Math.min(product.stock, quantity)
              : quantity,
        },
      ];
    });
  }

  function updateQuantity(productId, newQty) {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity:
                item.stock !== undefined ? Math.min(item.stock, newQty) : newQty,
            }
          : item
      )
    );
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className={isDark ? 'dark' : ''}>
          <div className="min-h-screen relative bg-[#F2F2EE] dark:bg-[#141513] text-[#222423] dark:text-[#F2F2EE] flex flex-col transition-colors duration-200">
            {/* Subtle Matte Paper-Grain Noise Overlay */}
            <div
              className="paper-grain pointer-events-none fixed inset-0 z-40 opacity-[0.03]"
              aria-hidden="true"
            />

            <AnnouncementBar />

            <Navbar
              brandName="Diz AUTOGARAGE"
              cartCount={cartCount}
              onOpenCart={() => setIsCartOpen(true)}
              isDark={isDark}
              onToggleTheme={() => setIsDark((prev) => !prev)}
            />

          <div className="flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    products={products}
                    isLoading={false}
                    onAddToCart={addToCart}
                  />
                }
              />
              <Route
                path="/products"
                element={
                  <ProductsPage
                    products={products}
                    isLoading={false}
                    error=""
                    onAddToCart={addToCart}
                  />
                }
              />
              <Route
                path="/product/:id"
                element={
                  <ProductDetailPage
                    products={products}
                    onAddToCart={addToCart}
                  />
                }
              />
              <Route
                path="/cart"
                element={
                  <CartPage
                    cart={cart}
                    onUpdateQty={updateQuantity}
                    onRemove={removeFromCart}
                  />
                }
              />
              <Route
                path="/checkout"
                element={<CheckoutPage cart={cart} onClearCart={clearCart} />}
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route
                path="/articles/:slug"
                element={<ArticleDetailPage products={products} />}
              />
            </Routes>
          </div>

          <Footer />

          <FloatingContactButton />

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            onUpdateQty={updateQuantity}
            onRemove={removeFromCart}
          />
          </div>
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
