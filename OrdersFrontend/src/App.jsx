import React, { useState } from 'react';
import Layout from './components/common/Layout/Layout';
import TwoColumnLayout from './components/common/TwoColumnLayout/TwoColumnLayout';
import OrderList from './components/OrderList/OrderList';
import OrderForm from './components/OrderForm/OrderForm';
import Button from './components/common/Button/Button';
import ApiStatus from './components/common/ApiStatus/ApiStatus';
import { useOrders } from './hooks/useOrders';
import './App.css'

function App() {
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const { 
    orders, 
    loading, 
    error, 
    selectedOrderId, 
    selectedOrder,
    createOrder,
    selectOrder,
    clearSelection 
  } = useOrders();

  const handleCreateOrder = () => {
    setIsCreatingOrder(true);
    clearSelection();
  };

  const handleOrderSelect = (orderId) => {
    selectOrder(orderId);
    setIsCreatingOrder(false);
  };

  const handleSaveOrder = async (orderData) => {
    try {
      await createOrder(orderData);
      setIsCreatingOrder(false);
      clearSelection();
    } catch (error) {
      // Обработка ошибок будет на следующем этапе
      console.error('Error creating order:', error);
    }
  };

  const headerAction = (
    <Button 
      onClick={handleCreateOrder}
      disabled={loading}
    >
      Создать заказ
    </Button>
  );

  const leftColumn = (
    <OrderList
      orders={orders}
      onOrderSelect={handleOrderSelect}
      selectedOrderId={selectedOrderId}
      loading={loading}
    />
  );

  const rightColumn = (
    <OrderForm
      mode={isCreatingOrder ? 'create' : selectedOrder ? 'view' : 'empty'}
      orderData={selectedOrder}
      onSave={handleSaveOrder}
      loading={loading}
    />
  );

  return (
    <>
      <ApiStatus />
      <Layout headerAction={headerAction}>
        <TwoColumnLayout
          leftColumn={leftColumn}
          rightColumn={rightColumn}
          leftColumnWidth="40%"
          rightColumnWidth="60%"
        />
      </Layout>
    </>
  );
}

export default App
