import { useOrders } from '../context/OrderContext';
import { formatCLP } from '../utils/currency';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const DashboardPage = () => {
  const { orders } = useOrders();

  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const pendingOrders = orders.filter(o => o.status !== 'completed').length;
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount ?? o.price ?? 0) || 0), 0);

  return (
    <>
      <PageHeader title="Panel de Control" subtitle="Gestiona todas tus órdenes desde aquí">
        <div className="hidden sm:flex items-center gap-3">
          <Link to="/create-order">
            <Button variant="primary" size="md" icon="➕">Crear Orden</Button>
          </Link>
          <Link to="/orders">
            <Button variant="outline" size="md" icon="📋">Ver Órdenes</Button>
          </Link>
        </div>
      </PageHeader>
      <div className="flex-1 px-6 py-12">
        <div className="max-w-6xl mx-auto">

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              label="Total de Órdenes"
              value={totalOrders}
              icon="📦"
              bgGradient="from-blue-50 to-blue-100"
              borderColor="border-blue-200"
              iconBg="bg-blue-100"
              textColor="text-blue-600"
              trend={totalOrders > 0 ? 12 : 0}
            />
            <StatCard
              label="Completadas"
              value={completedOrders}
              icon="✅"
              bgGradient="from-green-50 to-green-100"
              borderColor="border-green-200"
              iconBg="bg-green-100"
              textColor="text-green-600"
              trend={8}
            />
            <StatCard
              label="Pendientes"
              value={pendingOrders}
              icon="⏳"
              bgGradient="from-yellow-50 to-yellow-100"
              borderColor="border-yellow-200"
              iconBg="bg-yellow-100"
              textColor="text-yellow-600"
              trend={-3}
            />
            <StatCard
              label="Ingresos Totales"
              value={`$${formatCLP(totalRevenue)}`}
              icon="💰"
              bgGradient="from-purple-50 to-purple-100"
              borderColor="border-purple-200"
              iconBg="bg-purple-100"
              textColor="text-purple-600"
              trend={15}
            />
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Welcome Card */}
            <div className="lg:col-span-2">
              <Card
                title="¡Bienvenido al Sistema de Órdenes!"
                icon="👋"
                bgColor="bg-white"
                borderColor="border-gray-200"
              >
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    Este es un sistema de gestión de órdenes. Aquí puedes crear nuevas órdenes,
                    visualizar tu historial completo y realizar un seguimiento detallado de cada transacción.
                  </p>
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-lg mt-4 shadow-md">
                    <h4 className="font-semibold mb-2">🔍 Prueba Técnica</h4>
                    <p className="text-sm text-blue-100">
                      Este sistema contiene un bug intencional. Debes identificar y corregir el error
                      que ocurre al crear órdenes. La pista: revisa cómo se envían los datos al backend.
                    </p>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <Link to="/create-order" className="flex-1">
                      <Button variant="primary" size="lg" icon="➕" className="w-full">Crear Nueva Orden</Button>
                    </Link>
                    <Link to="/orders" className="flex-1">
                      <Button variant="outline" size="lg" icon="📋" className="w-full">Ver Todas las Órdenes</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <Card
                title="Acciones Rápidas"
                icon="⚡"
                bgColor="bg-white"
                borderColor="border-gray-200"
              >
                <div className="space-y-3">
                  <Link to="/create-order">
                    <Button variant="primary" size="md" className="w-full" icon="➕">
                      Nueva Orden
                    </Button>
                  </Link>
                  <Link to="/orders">
                    <Button variant="secondary" size="md" className="w-full" icon="📊">
                      Ver Historial
                    </Button>
                  </Link>
                </div>
              </Card>

              <Card
                title="Información"
                icon="ℹ️"
                bgColor="bg-gradient-to-br from-blue-50 to-indigo-50"
                borderColor="border-blue-200"
              >
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>Órdenes hoy:</span>
                    <span className="font-semibold">0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tasa de éxito:</span>
                    <span className="font-semibold">100%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tiempo promedio:</span>
                    <span className="font-semibold">2.5 min</span>
                  </div>
                  <hr className="my-2" />
                  <p className="text-xs text-gray-500">
                    Última actualización: {new Date().toLocaleTimeString('es-CL')}
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Recent Orders Preview */}
          {orders.length > 0 && (
            <Card
              title="Órdenes Recientes"
              icon="📊"
              bgColor="bg-white"
              borderColor="border-gray-200"
              className="mt-8"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Cliente</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-700">Monto</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-700">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(-5).reverse().map((order, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">{order.customerName}</td>
                        <td className="py-3 px-4 text-gray-600">{order.customerEmail}</td>
                        <td className="py-3 px-4 text-right font-semibold">${formatCLP(order.totalAmount)}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                            ✓ Creada
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
