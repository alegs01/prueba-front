import { useOrders } from '../context/OrderContext';
import { formatCLP } from '../utils/currency';
import Card from '../components/Card';
import { useState } from 'react';
import PageHeader from '../components/PageHeader';

const OrdersPage = () => {
  const { orders } = useOrders();
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredOrders = filterStatus === 'all'
    ? orders
    : orders.filter(o => (o.status || 'completed') === filterStatus);

  const getStatusColor = (status) => {
    const statusMap = {
      completed: { bg: 'bg-green-100', text: 'text-green-800', icon: '✅', label: 'Completada' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: '⏳', label: 'Pendiente' },
      cancelled: { bg: 'bg-red-100', text: 'text-red-800', icon: '❌', label: 'Cancelada' },
    };
    return statusMap[status] || statusMap.completed;
  };

  return (
    <>
      <PageHeader title="Historial de Órdenes" subtitle="Visualiza y gestiona todas tus órdenes creadas" />
      <div className="flex-1 px-6 py-12">
        <div className="max-w-6xl mx-auto">

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card bgColor="bg-white" className="text-center">
              <p className="text-3xl font-bold text-blue-600">{orders.length}</p>
              <p className="text-gray-600 text-sm mt-1">Total de Órdenes</p>
            </Card>
            <Card bgColor="bg-white" className="text-center">
              <p className="text-3xl font-bold text-green-600">{orders.filter(o => (o.status || 'completed') === 'completed').length}</p>
              <p className="text-gray-600 text-sm mt-1">Completadas</p>
            </Card>
            <Card bgColor="bg-white" className="text-center">
              <p className="text-3xl font-bold text-yellow-600">{orders.filter(o => (o.status || 'completed') === 'pending').length}</p>
              <p className="text-gray-600 text-sm mt-1">Pendientes</p>
            </Card>
            <Card bgColor="bg-white" className="text-center">
              <p className="text-3xl font-bold text-purple-600">
                ${formatCLP(orders.reduce((sum, o) => sum + (Number(o.totalAmount ?? o.price ?? 0) || 0), 0))}
              </p>
              <p className="text-gray-600 text-sm mt-1">Ingresos Totales</p>
            </Card>
          </div>

          {/* Filter */}
          <Card bgColor="bg-white" borderColor="border-gray-200" className="mb-6">
            <div className="flex flex-wrap gap-2">
              {['all', 'completed', 'pending', 'cancelled'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${filterStatus === status
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                  {status === 'all' ? '📋 Todas' : status === 'completed' ? '✅ Completadas' : status === 'pending' ? '⏳ Pendientes' : '❌ Canceladas'}
                </button>
              ))}
            </div>
          </Card>

          {/* Orders List */}
          {filteredOrders.length === 0 ? (
            <Card bgColor="bg-white" borderColor="border-gray-200" className="text-center py-16">
              <div>
                <p className="text-6xl mb-4">📦</p>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">No hay órdenes</h3>
                <p className="text-gray-600">
                  {filterStatus === 'all'
                    ? 'Comienza creando una nueva orden para verla aquí.'
                    : `No hay órdenes ${filterStatus === 'completed' ? 'completadas' : filterStatus === 'pending' ? 'pendientes' : 'canceladas'}.`}
                </p>
              </div>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order, index) => {
                const statusInfo = getStatusColor(order.status);
                const isExpanded = expandedOrder === index;

                return (
                  <Card
                    key={index}
                    bgColor="bg-white"
                    borderColor={isExpanded ? 'border-blue-300' : 'border-gray-200'}
                    className="cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setExpandedOrder(isExpanded ? null : index)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <div className="text-2xl">📦</div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-lg">
                              Orden de {order.customerName}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {order.customerEmail}
                            </p>
                          </div>
                          <div className={`${statusInfo.bg} ${statusInfo.text} px-3 py-1 rounded-full font-semibold text-sm flex items-center gap-1`}>
                            <span>{statusInfo.icon}</span>
                            {statusInfo.label}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-100">
                          <div>
                            <p className="text-xs text-gray-500 font-medium">Total</p>
                            <p className="text-lg font-bold text-gray-900">
                              ${formatCLP(order.totalAmount)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium">Productos</p>
                            <p className="text-lg font-bold text-gray-900">
                              {order.items?.length || 0}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium">Pago</p>
                            <p className="text-sm font-semibold text-gray-900">
                              {order.paymentMethod || 'No especificado'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium">Fecha</p>
                            <p className="text-sm font-semibold text-gray-900">
                              {new Date(order.createdAt || Date.now()).toLocaleDateString('es-CL')}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="ml-4 text-2xl transition-transform transform" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)' }}>
                        ▼
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-gray-200 animate-fade-in">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Customer Info */}
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3">📋 Información del Cliente</h4>
                            <div className="space-y-2 text-sm">
                              <div>
                                <p className="text-gray-500">Nombre</p>
                                <p className="font-medium text-gray-900">{order.customerName}</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Email</p>
                                <p className="font-medium text-gray-900">{order.customerEmail}</p>
                              </div>
                              <div>
                                <p className="text-gray-500">ID de Cliente</p>
                                <p className="font-medium text-gray-900 font-mono text-xs">{order.customerId}</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Dirección</p>
                                <p className="font-medium text-gray-900">{order.shippingAddress}</p>
                              </div>
                            </div>
                          </div>

                          {/* Products */}
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3">🛍️ Productos</h4>
                            <div className="space-y-2">
                              {order.items?.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-start p-2 bg-gray-50 rounded">
                                  <div className="text-sm">
                                    <p className="font-medium text-gray-900">{item.productName}</p>
                                    <p className="text-gray-500">Qty: {item.quantity}</p>
                                  </div>
                                  <p className="font-semibold text-gray-900">
                                    ${formatCLP(item.price)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Notes */}
                        {order.notes && (
                          <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
                            <p className="text-xs text-gray-500 font-medium mb-1">Notas</p>
                            <p className="text-sm text-gray-700">{order.notes}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default OrdersPage;
