import { useOrders } from '../context/OrderContext';
import Alert from './Alert';

const ErrorBanner = () => {
  const { error, clearError } = useOrders();

  if (!error) return null;

  return (
    <div className="fixed top-20 right-4 max-w-md z-50 animate-fade-in">
      <Alert
        type="error"
        title="Error al crear la orden"
        message={error}
        icon="❌"
        onClose={clearError}
      />
    </div>
  );
};

export default ErrorBanner;
