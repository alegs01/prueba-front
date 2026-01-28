import { createContext, useContext, useState, useEffect } from 'react';
import { getOrders, getStats } from '../services/orderService';

const OrderContext = createContext();

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within OrderProvider');
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, revenue: 0 });

  const addOrder = (order) => {
    setOrders(prev => [...prev, order]);
    setStats(prev => ({
      total: prev.total + 1,
      completed: prev.completed + (order.status === 'completed' ? 1 : 0),
      pending: prev.pending + (order.status === 'pending' ? 1 : 0),
      revenue: prev.revenue + (Math.round(Number(order.totalAmount || order.price || 0) || 0)),
    }));
  };

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await getOrders();
        if (!mounted) return;

        const normalized = (Array.isArray(data) ? data : []).map(o => {
          let createdAtIso = new Date().toISOString();
          const createdAt = o.createdAt;
          try {
            if (createdAt) {
              if (typeof createdAt === 'object' && (createdAt.seconds || createdAt._seconds)) {
                const secs = createdAt.seconds ?? createdAt._seconds;
                createdAtIso = new Date(secs * 1000).toISOString();
              } else if (typeof createdAt === 'string') {
                createdAtIso = new Date(createdAt).toISOString();
              } else if (typeof createdAt === 'number') {
                createdAtIso = new Date(createdAt).toISOString();
              }
            }
          } catch (e) {
            // fallback to now
          }

          const rawTotal = Number(o.totalAmount ?? o.price ?? 0);
          const rawPrice = Number(o.price ?? o.totalAmount ?? 0);
          const totalAmount = Math.round(!isNaN(rawTotal) ? rawTotal : 0);
          const price = Math.round(!isNaN(rawPrice) ? rawPrice : 0);

          return {
            id: o.id || o._id || `order-${Date.now()}`,
            customer: o.customer || o.customerName || 'Sin cliente',
            customerName: o.customerName || o.customer || 'Sin cliente',
            customerEmail: o.customerEmail || o.metadata?.email || 'sin@email.com',
            customerId: o.customerId || '',
            items: Array.isArray(o.items) ? o.items : [],
            totalAmount: totalAmount,
            price: price,
            status: o.status || 'pending',
            notes: o.notes || o.metadata?.notes || '',
            shippingAddress: o.shippingAddress || '',
            paymentMethod: o.paymentMethod || '',
            metadata: o.metadata || {},
            createdAt: createdAtIso,
          };
        });

        setOrders(normalized);
      } catch (e) {
        setError(e.message || 'Error fetching orders');
      } finally {
        setLoading(false);
      }

      try {
        const s = await getStats();
        if (!mounted) return;
        setStats({ ...(s || { total: 0, completed: 0, pending: 0, revenue: 0 }), revenue: Math.round((s?.revenue) || 0) });
      } catch (e) {
        // ignore stats error
      }
    };

    load();
    return () => { mounted = false };
  }, []);

  const clearError = () => {
    setError(null);
  };

  const value = {
    orders,
    setOrders,
    loading,
    setLoading,
    error,
    setError,
    addOrder,
    clearError,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};
