import { useAuth } from './contexts/AuthContext';
import LoginPage from './components/LoginPage';
import ProductsPage from './components/ProductsPage';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return user ? <ProductsPage /> : <LoginPage />;
}

export default App;
