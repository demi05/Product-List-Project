// src/App.jsx
import { useState } from "react";
import ProductList from "./components/ProductsList.jsx";
import CreateProductManual from "./components/CreateProductManual.jsx";
import CreateProductLibrary from "./components/CreateProductLibrary.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import "./App.css"; 

function App() {
  const [currentView, setCurrentView] = useState("list");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleProductClick = (id) => {
    setSelectedProductId(id);
    setCurrentView("details");
  };

  return (
    <div className="App">
      {/* --- Navigation Header --- */}
      <nav className="app-nav">
        <h1 
          className="nav-brand"
          onClick={() => setCurrentView("list")}
        >
          🛍️ Product Dashboard
        </h1>

        <div className="nav-actions">
          {currentView === "list" ? (
            <>
              <button 
                onClick={() => setCurrentView("create-manual")} 
                className="nav-btn"
              >
                + Add (Manual)
              </button>
              <button 
                onClick={() => setCurrentView("create-library")} 
                className="nav-btn"
              >
                + Add (Library)
              </button>
            </>
          ) : (
            <button
              onClick={() => setCurrentView("list")}
              className="nav-btn secondary"
            >
              ← Back to List
            </button>
          )}
        </div>
      </nav>

      {/* --- Main Content Area --- */}
      <main className="app-main">
        
        {currentView === "list" && (
          <>
            <h2 className="section-title">All Products</h2>
            <ProductList onProductClick={handleProductClick} />
          </>
        )}

        {currentView === "details" && selectedProductId && (
          <ProductDetail 
            productId={selectedProductId} 
            onBack={() => setCurrentView("list")} 
          />
        )}

        {currentView === "create-manual" && (
          <CreateProductManual onSuccess={() => setCurrentView("list")} />
        )}

        {currentView === "create-library" && (
          <CreateProductLibrary onSuccess={() => setCurrentView("list")} />
        )}

      </main>
    </div>
  );
}

export default App;