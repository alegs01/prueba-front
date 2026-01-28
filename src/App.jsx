import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { ToastProvider } from './context/ToastContext';
import Toasts from './components/Toasts';
import Sidebar from './components/Sidebar';
import DashboardPage from './pages/DashboardPage';
import CreateOrderPage from './pages/CreateOrderPage';
import OrdersPage from './pages/OrdersPage';

function App() {
  return (
    <ToastProvider>
      <OrderProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 flex">
            <Sidebar />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/create-order" element={<CreateOrderPage />} />
                <Route path="/orders" element={<OrdersPage />} />
                {/* 404 Route */}
                <Route path="*" element={
                  <div className="min-h-screen flex items-center justify-center px-4">
                    <div className="text-center">
                      <p className="text-6xl mb-4">🔍</p>
                      <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
                      <p className="text-xl text-gray-600 mb-6">Página no encontrada</p>
                      <a href="/" className="text-blue-600 hover:text-blue-700 font-semibold">
                        ← Volver al Dashboard
                      </a>
                    </div>
                  </div>
                } />
              </Routes>
            </main>
          </div>
        </Router>
        <Toasts />
      </OrderProvider>
    </ToastProvider>
  );
}

export default App;

