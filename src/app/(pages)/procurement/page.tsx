'use client';

import Link from "next/link";
import { useState } from "react";
import styles from "./procurement.module.css";

export default function Procurement() {
  const [activeTab, setActiveTab] = useState('orders');
  
  const orders = [
    {
      id: "PO-2024-156",
      supplier: "TechCorp Solutions",
      items: 12,
      total: "$15,240",
      status: "approved",
      date: "2024-11-25",
      delivery: "2024-12-02"
    },
    {
      id: "PO-2024-155",
      supplier: "Office Essentials Ltd",
      items: 8,
      total: "$2,890",
      status: "pending",
      date: "2024-11-24",
      delivery: "2024-11-30"
    },
    {
      id: "PO-2024-154",
      supplier: "Industrial Supplies Co",
      items: 25,
      total: "$8,750",
      status: "delivered",
      date: "2024-11-20",
      delivery: "2024-11-27"
    }
  ];

  const suppliers = [
    {
      name: "TechCorp Solutions",
      category: "Electronics",
      rating: 4.8,
      orders: 23,
      lastOrder: "2 days ago"
    },
    {
      name: "Office Essentials Ltd",
      category: "Stationery",
      rating: 4.5,
      orders: 15,
      lastOrder: "1 week ago"
    },
    {
      name: "Industrial Supplies Co",
      category: "Equipment",
      rating: 4.2,
      orders: 8,
      lastOrder: "3 days ago"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#ff8c00';
      case 'approved': return '#4caf50';
      case 'delivered': return '#2196f3';
      case 'cancelled': return '#ff4444';
      default: return '#666';
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.backButton}>←</Link>
        <h1>Procurement</h1>
        <button className={styles.addButton}>+</button>
      </header>

      <main className={styles.main}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'orders' ? styles.active : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Purchase Orders
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'suppliers' ? styles.active : ''}`}
            onClick={() => setActiveTab('suppliers')}
          >
            Suppliers
          </button>
        </div>

        {activeTab === 'orders' && (
          <div className={styles.ordersSection}>
            <div className={styles.summary}>
              <div className={styles.summaryCard}>
                <span className={styles.summaryNumber}>8</span>
                <span className={styles.summaryLabel}>Active Orders</span>
              </div>
              <div className={styles.summaryCard}>
                <span className={styles.summaryNumber}>$45K</span>
                <span className={styles.summaryLabel}>Monthly Spend</span>
              </div>
            </div>

            <div className={styles.ordersList}>
              {orders.map((order) => (
                <div key={order.id} className={styles.orderItem}>
                  <div className={styles.orderHeader}>
                    <div className={styles.orderInfo}>
                      <h3 className={styles.orderNumber}>{order.id}</h3>
                      <p className={styles.supplier}>{order.supplier}</p>
                    </div>
                    <div 
                      className={styles.statusBadge}
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {order.status}
                    </div>
                  </div>
                  
                  <div className={styles.orderDetails}>
                    <div className={styles.orderMeta}>
                      <span className={styles.items}>{order.items} items</span>
                      <span className={styles.total}>{order.total}</span>
                    </div>
                    <div className={styles.dates}>
                      <span className={styles.orderDate}>Ordered: {order.date}</span>
                      <span className={styles.deliveryDate}>Delivery: {order.delivery}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'suppliers' && (
          <div className={styles.suppliersSection}>
            <div className={styles.suppliersList}>
              {suppliers.map((supplier, index) => (
                <div key={index} className={styles.supplierItem}>
                  <div className={styles.supplierHeader}>
                    <div className={styles.supplierInfo}>
                      <h3 className={styles.supplierName}>{supplier.name}</h3>
                      <p className={styles.supplierCategory}>{supplier.category}</p>
                    </div>
                    <div className={styles.rating}>
                      <span className={styles.stars}>★</span>
                      <span className={styles.ratingValue}>{supplier.rating}</span>
                    </div>
                  </div>
                  
                  <div className={styles.supplierMeta}>
                    <span className={styles.orderCount}>{supplier.orders} orders</span>
                    <span className={styles.lastOrder}>Last: {supplier.lastOrder}</span>
                  </div>
                  
                  <button className={styles.contactButton}>
                    📞 Contact
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}