import { useState } from 'react';
import { formatCLP } from '../utils/currency';
import { createOrder } from '../services/orderService';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import { PAYMENT_METHODS } from '../constants';
import Button from './Button';
import Input from './Input';
import Alert from './Alert';
import Card from './Card';

const CreateOrderForm = () => {
  const { addOrder, setLoading, setError, clearError, loading } = useOrders();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    customerId: '',
    customerName: '',
    customerEmail: '',
    shippingAddress: '',
    paymentMethod: PAYMENT_METHODS.CREDIT_CARD,
    notes: '',
  });

  const [items, setItems] = useState([
    { productId: '1', productName: '', quantity: '1', price: '' }
  ]);

  const [validationErrors, setValidationErrors] = useState({});


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    clearError();
    setValidationErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
    clearError();
  };

  const addItem = () => {
    setItems([...items, { productId: String(items.length + 1), productName: '', quantity: '1', price: '' }]);
  };

  const removeItem = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => {
      const itemTotal = parseFloat(item.price || 0) * parseInt(item.quantity || 0, 10);
      return sum + itemTotal;
    }, 0).toFixed(2);
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.customerName.trim()) errors.customerName = 'El nombre del cliente es requerido';
    if (!formData.customerEmail.trim()) errors.customerEmail = 'El email es requerido';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) errors.customerEmail = 'Email inválido';
    if (!formData.shippingAddress.trim()) errors.shippingAddress = 'La dirección es requerida';

    const validItems = items.filter(item => item.productName && item.price);
    if (validItems.length === 0) errors.items = 'Debes agregar al menos un producto';

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    clearError();

    try {
      const orderData = {
        ...formData,
        customerId: formData.customerId || `CUST-${Date.now()}`,
        items: items.filter(item => item.productName && item.price).map(item => ({
          ...item,
          quantity: parseInt(item.quantity, 10),
          price: parseFloat(item.price), // ✅ FIX: Convertir a número
        })),
        totalAmount: parseFloat(calculateTotal()), // ✅ FIX: Convertir a número
      };

      // No forced bad-request option in normal flow

      console.log('📦 Enviando orden:', orderData);
      const response = await createOrder(orderData);

      addOrder(response);
      addToast({ type: 'success', title: 'Orden creada', message: 'La orden se creó correctamente' });

      // Reset form
      setFormData({
        customerId: '',
        customerName: '',
        customerEmail: '',
        shippingAddress: '',
        paymentMethod: PAYMENT_METHODS.CREDIT_CARD,
        notes: '',
      });
      setItems([{ productId: '1', productName: '', quantity: '1', price: '' }]);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Error al crear la orden';
      setError(errorMessage);
      addToast({ type: 'error', title: 'Error', message: errorMessage });
      console.error('❌ Error completo:', err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 rounded-lg border-l-4 border-blue-600 pl-4">
            Crear Nueva Orden
          </h1>
          <p className="text-gray-600 text-lg">
            Completa el formulario para registrar una nueva orden en el sistema
          </p>
        </div>

        {/* Success Alert removed - using Toast instead */}

        {/* Validation Error Summary */}
        {Object.keys(validationErrors).length > 0 && (
          <div className="mb-6 animate-fade-in">
            <Alert
              type="warning"
              title="Errores de Validación"
              message={`Por favor completa todos los campos requeridos`}
              icon="⚠️"
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Information Card */}
          <Card
            title="Información del Cliente"
            icon="👤"
            bgColor="bg-white"
            borderColor="border-gray-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Nombre del Cliente"
                name="customerName"
                type="text"
                value={formData.customerName}
                onChange={handleInputChange}
                error={validationErrors.customerName}
                placeholder="Juan Pérez García"
                icon="👤"
                required
              />
              <Input
                label="Email del Cliente"
                name="customerEmail"
                type="email"
                value={formData.customerEmail}
                onChange={handleInputChange}
                error={validationErrors.customerEmail}
                placeholder="juan@ejemplo.com"
                icon="📧"
                required
              />
            </div>
          </Card>


          {/* Order Items Card */}
          <Card
            title="Productos"
            icon="🛍️"
            bgColor="bg-white"
            borderColor="border-gray-200"
          >
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="md:col-span-2">
                      <Input
                        label={index === 0 ? "Nombre del Producto" : ""}
                        value={item.productName}
                        onChange={(e) => handleItemChange(index, 'productName', e.target.value)}
                        placeholder="Ej: Laptop Dell XPS 13"
                        icon="📦"
                        required
                      />
                    </div>
                    <Input
                      label={index === 0 ? "Cantidad" : ""}
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                      min="1"
                      placeholder="1"
                      icon="📊"
                      required
                    />
                    <Input
                      label={index === 0 ? "Precio Unitario" : ""}
                      type="number"
                      step="0.01"
                      value={item.price}
                      onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                      placeholder="0.00"
                      icon="💵"
                      required
                    />
                  </div>
                  {items.length > 1 && (
                    <Button
                      variant="danger"
                      size="sm"
                      icon="🗑️"
                      onClick={() => removeItem(index)}
                      className="mt-3"
                    >
                      Eliminar Producto
                    </Button>
                  )}
                </div>
              ))}

              {validationErrors.items && (
                <p className="text-sm text-red-600">{validationErrors.items}</p>
              )}

              <Button
                type="button"
                variant="outline"
                size="md"
                icon="➕"
                onClick={addItem}
                className="w-full"
              >
                Agregar Otro Producto
              </Button>

              {/* Total Summary */}
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-700">Subtotal:</span>
                  <span className="text-3xl font-bold text-blue-600">${formatCLP(Number(calculateTotal()))}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Shipping & Payment Card */}
          <Card
            title="Envío y Pago"
            icon="🚚"
            bgColor="bg-white"
            borderColor="border-gray-200"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dirección de Envío *
                </label>
                <textarea
                  name="shippingAddress"
                  value={formData.shippingAddress}
                  onChange={handleInputChange}
                  rows="3"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none ${validationErrors.shippingAddress
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300 bg-white hover:border-gray-400'
                    }`}
                  placeholder="Calle Principal 123, Depto 4B, Ciudad, CP 123456"
                />
                {validationErrors.shippingAddress && (
                  <p className="mt-1 text-sm text-red-600">{validationErrors.shippingAddress}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Método de Pago *
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white hover:border-gray-400"
                >
                  <option value={PAYMENT_METHODS.CREDIT_CARD}>💳 Tarjeta de Crédito</option>
                  <option value={PAYMENT_METHODS.DEBIT_CARD}>🏦 Tarjeta de Débito</option>
                  <option value={PAYMENT_METHODS.CASH}>💵 Efectivo</option>
                  <option value={PAYMENT_METHODS.TRANSFER}>🔄 Transferencia Bancaria</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Notes Card */}
          <Card
            title="Notas Adicionales"
            icon="📝"
            bgColor="bg-white"
            borderColor="border-gray-200"
          >
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none bg-white hover:border-gray-400"
              placeholder="Instrucciones especiales, comentarios adicionales o información importante..."
            />
          </Card>

          {/* Submit Button */}
          <div className="flex gap-4 justify-end pt-6">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              icon="↩️"
              onClick={() => {
                setFormData({
                  customerId: '',
                  customerName: '',
                  customerEmail: '',
                  shippingAddress: '',
                  paymentMethod: PAYMENT_METHODS.CREDIT_CARD,
                  notes: '',
                });
                setItems([{ productId: '1', productName: '', quantity: '1', price: '' }]);
                setValidationErrors({});
              }}
            >
              Limpiar Formulario
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon="✅"
              loading={loading}
              disabled={loading}
            >
              {loading ? 'Creando Orden...' : 'Crear Orden'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateOrderForm;
