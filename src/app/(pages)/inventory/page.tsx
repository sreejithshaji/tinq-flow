import Link from "next/link";
import styles from "./inventory.module.css";

export default function Inventory() {
  const inventoryItems = [
    {
      id: 1,
      name: "Office Chairs",
      sku: "OFC-CHR-001",
      quantity: 15,
      minStock: 20,
      category: "Furniture",
      status: "low",
      lastUpdated: "2 hours ago"
    },
    {
      id: 2,
      name: "Laptops - Dell XPS 13",
      sku: "ELC-LAP-003",
      quantity: 8,
      minStock: 5,
      category: "Electronics",
      status: "good",
      lastUpdated: "1 day ago"
    },
    {
      id: 3,
      name: "A4 Paper Reams",
      sku: "STA-PAP-001",
      quantity: 2,
      minStock: 10,
      category: "Stationery",
      status: "critical",
      lastUpdated: "30 minutes ago"
    },
    {
      id: 4,
      name: "Wireless Mouse",
      sku: "ELC-MOU-002",
      quantity: 25,
      minStock: 15,
      category: "Electronics",
      status: "good",
      lastUpdated: "5 hours ago"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return '#ff4444';
      case 'low': return '#ff8c00';
      case 'good': return '#4caf50';
      default: return '#666';
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.backButton}>←</Link>
        <h1>Inventory</h1>
        <button className={styles.searchButton}>🔍</button>
      </header>

      <main className={styles.main}>
        <div className={styles.summary}>
          <div className={styles.summaryCard}>
            <span className={styles.summaryNumber}>248</span>
            <span className={styles.summaryLabel}>Total Items</span>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryNumber}>12</span>
            <span className={styles.summaryLabel}>Low Stock</span>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryNumber}>3</span>
            <span className={styles.summaryLabel}>Out of Stock</span>
          </div>
        </div>

        <div className={styles.filters}>
          <button className={`${styles.filterButton} ${styles.active}`}>All</button>
          <button className={styles.filterButton}>Low Stock</button>
          <button className={styles.filterButton}>Critical</button>
        </div>

        <div className={styles.inventoryList}>
          {inventoryItems.map((item) => (
            <div key={item.id} className={styles.inventoryItem}>
              <div className={styles.itemHeader}>
                <div className={styles.itemInfo}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <p className={styles.itemSku}>SKU: {item.sku}</p>
                </div>
                <div 
                  className={styles.statusBadge}
                  style={{ backgroundColor: getStatusColor(item.status) }}
                >
                  {item.status}
                </div>
              </div>
              
              <div className={styles.itemDetails}>
                <div className={styles.stockInfo}>
                  <span className={styles.stockCurrent}>{item.quantity} units</span>
                  <span className={styles.stockMin}>Min: {item.minStock}</span>
                </div>
                <div className={styles.itemMeta}>
                  <span className={styles.category}>{item.category}</span>
                  <span className={styles.lastUpdated}>{item.lastUpdated}</span>
                </div>
              </div>
              
              <div className={styles.itemActions}>
                <button className={styles.actionButton}>✏️ Edit</button>
                <button className={styles.actionButton}>🛒 Reorder</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}