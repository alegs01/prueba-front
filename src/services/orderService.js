import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants';

export const createOrder = async (orderData) => {
  try {
    const items = orderData.items.map(item => ({
      productId: item.productId,
      productName: item.productName,
      quantity: parseInt(item.quantity, 10),
      price: Math.round(typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0),
    }));

    const total = Math.round(typeof orderData.totalAmount === 'number' ? orderData.totalAmount : parseFloat(orderData.totalAmount) || 0);

    const validatedData = {
      customer: orderData.customerName || orderData.customerId || 'unknown',
      items,
      price: total,

      customerId: orderData.customerId,
      customerName: orderData.customerName,
      totalAmount: total,
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod,
      notes: orderData.notes || '',
    };

    const response = await apiClient.post(API_ENDPOINTS.ORDERS, validatedData);

    console.log('✅ Orden creada exitosamente:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error al crear la orden:', error.response?.data || error.message);
    throw error;
  }
};

export const getOrders = async () => {
  try {
    const response = await apiClient.get(API_ENDPOINTS.ORDERS);
    return response.data;
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
};

export const getStats = async () => {
  try {
    const response = await apiClient.get(API_ENDPOINTS.ORDERS_STATS);
    return response.data;
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
};

export const getOrderById = async (orderId) => {
  try {
    const response = await apiClient.get(`${API_ENDPOINTS.ORDERS}/${orderId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching order:', error);
    throw error;
  }
};
