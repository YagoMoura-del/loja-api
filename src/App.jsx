import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ListaProdutos from './components/ListaProdutos';
import DetalhesProduto from './pages/DetalhesProduto';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <div className="header-inner">
            <Link to="/" className="header-logo">
              <span className="header-logo-icon">S</span>
              <span>Catálogo</span>
            </Link>
            <nav className="header-nav">
              <Link to="/">Produtos</Link>
            </nav>
          </div>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<ListaProdutos />} />
            <Route path="/produtos/:id" element={<DetalhesProduto />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
