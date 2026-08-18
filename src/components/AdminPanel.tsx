import { useState, useEffect, type FC } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  BarChart3,
  Settings,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Bell,
  Search,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  UserPlus,
  Eye,
  Edit3,
  Trash2,
  Plus,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Truck,
  Image as ImageIcon,
  Layers,
  ChevronLeft,
  ArrowUpDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api, isAdmin } from "../services/api";
import "../styling/AdminPanel.css";

export type AdminView =
  | "dashboard"
  | "products"
  | "orders"
  | "customers"
  | "analytics"
  | "settings";

interface AdminPanelProps {
  products: any[];
  orders?: any[];
  customers?: any[];
  onBackToStore?: () => void;
}

/* ============================================================
   MAIN ADMIN PANEL COMPONENT
   ============================================================ */
const AdminPanel: FC<AdminPanelProps> = ({
  products: initialProducts,
  orders: initialOrders,
  customers: initialCustomers,
  onBackToStore,
}) => {
  const [activeView, setActiveView] = useState<AdminView>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminProducts, setAdminProducts] = useState<any[]>(initialProducts);
  const [adminOrders, setAdminOrders] = useState<any[]>(initialOrders || []);
  const [adminCustomers, setAdminCustomers] = useState<any[]>(initialCustomers || []);
  const [dashboardStats, setDashboardStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Verify admin on mount
  useEffect(() => {
    if (!isAdmin()) {
      navigate("/");
      return;
    }
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [dash, ordersData, usersData] = await Promise.all([
        api.adminDashboard(),
        api.adminOrders(),
        api.adminUsers(),
      ]);
      if (!dash.error) setDashboardStats(dash);
      if (!ordersData.error) setAdminOrders(ordersData.orders || []);
      if (!usersData.error) setAdminCustomers(usersData.users || []);
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    } finally {
      setLoading(false);
    }
  };

  const navItems: { id: AdminView; label: string; icon: any; badge?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package, badge: adminProducts.length },
    { id: "orders", label: "Orders", icon: ShoppingBag, badge: adminOrders.length },
    { id: "customers", label: "Customers", icon: Users, badge: adminCustomers.length },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/sign-in");
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div style={{ textAlign: "center", padding: "60px", color: "#6b7280" }}>
          Loading admin data...
        </div>
      );
    }

    switch (activeView) {
      case "dashboard":
        return <AdminDashboard stats={dashboardStats} orders={adminOrders} products={adminProducts} customers={adminCustomers} />;
      case "products":
        return <AdminProducts products={adminProducts} onProductsChange={setAdminProducts} />;
      case "orders":
        return <AdminOrders orders={adminOrders} onOrdersChange={setAdminOrders} />;
      case "customers":
        return <AdminCustomers customers={adminCustomers} onCustomersChange={setAdminCustomers} />;
      case "analytics":
        return <AdminAnalytics products={adminProducts} orders={adminOrders} />;
      case "settings":
        return <AdminSettings />;
      default:
        return <AdminDashboard stats={dashboardStats} orders={adminOrders} products={adminProducts} customers={adminCustomers} />;
    }
  };

  return (
    <div className="admin-panel">
      {/* Mobile Header */}
      <div className="admin-mobile-header">
        <button className="admin-mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <span className="admin-mobile-title">Admin Panel</span>
        <div className="admin-mobile-actions">
          <button className="admin-notif-btn">
            <Bell size={20} />
            <span className="admin-notif-badge">3</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="admin-mobile-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="admin-mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="admin-mobile-menu-header">
              <span className="admin-logo">Ecommerce</span>
              <button onClick={() => setMobileMenuOpen(false)}><X size={22} /></button>
            </div>
            <nav className="admin-mobile-nav">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  className={`admin-mobile-nav-item ${activeView === item.id ? "active" : ""}`}
                  onClick={() => { setActiveView(item.id); setMobileMenuOpen(false); }}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                  {item.badge ? <span className="admin-nav-badge">{item.badge}</span> : null}
                </button>
              ))}
            </nav>
            <div className="admin-mobile-menu-footer">
              <button className="admin-mobile-back" onClick={onBackToStore}>
                <ChevronLeft size={18} /> Back to Store
              </button>
              <button className="admin-mobile-logout" onClick={handleLogout}>
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "" : "collapsed"}`}>
        <div className="admin-sidebar-header">
          <span className="admin-logo">Ecommerce</span>
          <button className="admin-sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>

        <nav className="admin-sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`admin-nav-item ${activeView === item.id ? "active" : ""}`}
              onClick={() => setActiveView(item.id)}
              title={!sidebarOpen ? item.label : undefined}
            >
              <item.icon size={20} />
              {sidebarOpen && (
                <>
                  <span>{item.label}</span>
                  {item.badge ? <span className="admin-nav-badge">{item.badge}</span> : null}
                </>
              )}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <button className="admin-back-btn" onClick={onBackToStore}>
            <ChevronLeft size={18} />
            {sidebarOpen && <span>Back to Store</span>}
          </button>
          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <h1 className="admin-page-title">{navItems.find((n) => n.id === activeView)?.label}</h1>
          </div>
          <div className="admin-topbar-right">
            <div className="admin-search-bar">
              <Search size={16} />
              <input type="text" placeholder="Search..." />
            </div>
            <button className="admin-notif-btn">
              <Bell size={20} />
              <span className="admin-notif-badge">3</span>
            </button>
            <div className="admin-user-pill">
              <div className="admin-user-avatar">A</div>
              <span className="admin-user-name">Admin</span>
            </div>
          </div>
        </header>
        <div className="admin-content">{renderContent()}</div>
      </main>
    </div>
  );
};

/* ============================================================
   DASHBOARD
   ============================================================ */
const AdminDashboard: FC<{ stats: any; products: any[]; orders: any[]; customers: any[] }> = ({
  stats,
  products,
  orders,
  customers,
}) => {
  const totalRevenue = stats?.total_revenue || orders.reduce((sum, o) => sum + (o.total_amount || 0), 0);
  const totalOrders = stats?.total_orders || orders.length;
  const totalProducts = stats?.total_products || products.length;
  const totalCustomers = stats?.total_users || customers.length;

  const recentOrders = orders.slice(0, 5);
  const topProducts = [...products].sort((a, b) => (b.sales || 0) - (a.sales || 0)).slice(0, 5);

  const dashStats = [
    { label: "Total Revenue", value: `$${totalRevenue.toFixed(2)}`, change: "+12.5%", up: true, icon: DollarSign, color: "#10b981", bg: "#ecfdf5" },
    { label: "Total Orders", value: totalOrders.toString(), change: "+8.2%", up: true, icon: ShoppingCart, color: "#3b82f6", bg: "#eff6ff" },
    { label: "Total Products", value: totalProducts.toString(), change: "+3.1%", up: true, icon: Package, color: "#f59e0b", bg: "#fffbeb" },
    { label: "Total Customers", value: totalCustomers.toString(), change: "-1.4%", up: false, icon: Users, color: "#8b5cf6", bg: "#f5f3ff" },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-stats-grid">
        {dashStats.map((stat) => (
          <div key={stat.label} className="admin-stat-card">
            <div className="admin-stat-icon" style={{ background: stat.bg, color: stat.color }}>
              <stat.icon size={22} />
            </div>
            <div className="admin-stat-info">
              <p className="admin-stat-label">{stat.label}</p>
              <h3 className="admin-stat-value">{stat.value}</h3>
              <span className={`admin-stat-change ${stat.up ? "up" : "down"}`}>
                {stat.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {stat.change} from last month
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-charts-row">
        <div className="admin-chart-card">
          <div className="admin-chart-header">
            <h3>Revenue Overview</h3>
            <select className="admin-chart-filter"><option>This Week</option><option>This Month</option><option>This Year</option></select>
          </div>
          <div className="admin-chart-placeholder"><BarChartSVG /></div>
        </div>
        <div className="admin-chart-card admin-chart-card--small">
          <div className="admin-chart-header"><h3>Order Status</h3></div>
          <div className="admin-chart-placeholder"><DonutChartSVG /></div>
        </div>
      </div>

      <div className="admin-bottom-row">
        <div className="admin-table-card">
          <div className="admin-table-header"><h3>Recent Orders</h3><button className="admin-view-all">View All</button></div>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {recentOrders.length > 0 ? recentOrders.map((order, i) => (
                  <tr key={order.id || i}>
                    <td className="admin-order-id">#{order.id || `ORD-${1000 + i}`}</td>
                    <td>{order.customer_name || order.customer || "Guest"}</td>
                    <td>{order.created_at || order.date || "2024-06-20"}</td>
                    <td>${(order.total_amount || order.total || 0).toFixed(2)}</td>
                    <td><span className={`admin-status-badge admin-status--${order.status || "pending"}`}>{order.status || "Pending"}</span></td>
                  </tr>
                )) : <tr><td colSpan={5} className="admin-empty-cell">No orders yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-table-card">
          <div className="admin-table-header"><h3>Top Products</h3><button className="admin-view-all">View All</button></div>
          <div className="admin-top-products">
            {topProducts.length > 0 ? topProducts.map((product, i) => (
              <div key={product.id} className="admin-top-product">
                <div className="admin-top-product-rank">{i + 1}</div>
                <img src={product.image} alt={product.title} className="admin-top-product-img" />
                <div className="admin-top-product-info">
                  <p className="admin-top-product-title">{product.title}</p>
                  <p className="admin-top-product-sales">{product.sales || 0} sales</p>
                </div>
                <span className="admin-top-product-price">${typeof product.price === "number" ? product.price.toFixed(2) : product.price}</span>
              </div>
            )) : <p className="admin-empty-text">No products data available</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   PRODUCTS
   ============================================================ */
const AdminProducts: FC<{ products: any[]; onProductsChange: (p: any[]) => void }> = ({ products, onProductsChange }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"name" | "price" | "stock" | "sales">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const itemsPerPage = 8;

  const categories = ["all", ...Array.from(new Set(products.map((p) => p.category).filter(Boolean)))];

  let filtered = products.filter((p) => {
    const matchesSearch = !searchQuery || p.title?.toLowerCase().includes(searchQuery.toLowerCase()) || p.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  filtered.sort((a, b) => {
    let valA: any, valB: any;
    switch (sortBy) {
      case "price": valA = typeof a.price === "number" ? a.price : parseFloat(a.price?.replace("$", "") || 0); valB = typeof b.price === "number" ? b.price : parseFloat(b.price?.replace("$", "") || 0); break;
      case "stock": valA = a.stock || 0; valB = b.stock || 0; break;
      case "sales": valA = a.sales || 0; valB = b.sales || 0; break;
      default: valA = a.title || ""; valB = b.title || "";
    }
    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSort = (field: "name" | "price" | "stock" | "sales") => {
    if (sortBy === field) { setSortOrder(sortOrder === "asc" ? "desc" : "asc"); }
    else { setSortBy(field); setSortOrder("asc"); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    const res = await api.adminDeleteProduct(id);
    if (!res.error) {
      onProductsChange(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="admin-products">
      <div className="admin-toolbar">
        <div className="admin-toolbar-left">
          <div className="admin-search-bar admin-search-bar--lg">
            <Search size={16} />
            <input type="text" placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="admin-filter-group">
            <Filter size={16} />
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              {categories.map((c) => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>
        </div>
        <div className="admin-toolbar-right">
          <button className="admin-btn admin-btn--secondary"><Download size={16} /> Export</button>
          <button className="admin-btn admin-btn--primary" onClick={() => setShowAddModal(true)}><Plus size={16} /> Add Product</button>
        </div>
      </div>

      <div className="admin-table-card admin-table-card--full">
        <div className="admin-table-wrapper">
          <table className="admin-table admin-table--products">
            <thead>
              <tr>
                <th>Product</th>
                <th onClick={() => handleSort("name")} className="admin-sortable">Name <ArrowUpDown size={14} /></th>
                <th onClick={() => handleSort("price")} className="admin-sortable">Price <ArrowUpDown size={14} /></th>
                <th onClick={() => handleSort("stock")} className="admin-sortable">Stock <ArrowUpDown size={14} /></th>
                <th onClick={() => handleSort("sales")} className="admin-sortable">Sales <ArrowUpDown size={14} /></th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="admin-product-cell">
                      <img src={product.image} alt={product.title} />
                      <div>
                        <p className="admin-product-name">{product.title}</p>
                        <p className="admin-product-category">{product.category || "Uncategorized"}</p>
                      </div>
                    </div>
                  </td>
                  <td>{product.title}</td>
                  <td>${typeof product.price === "number" ? product.price.toFixed(2) : product.price}</td>
                  <td>{product.stock || 0}</td>
                  <td>{product.sales || 0}</td>
                  <td>
                    <span className={`admin-status-badge ${(product.stock || 0) > 10 ? "admin-status--in-stock" : (product.stock || 0) > 0 ? "admin-status--low-stock" : "admin-status--out-of-stock"}`}>
                      {(product.stock || 0) > 10 ? "In Stock" : (product.stock || 0) > 0 ? "Low Stock" : "Out of Stock"}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions">
                      <button className="admin-action-btn" title="View"><Eye size={16} /></button>
                      <button className="admin-action-btn" title="Edit" onClick={() => setEditingProduct(product)}><Edit3 size={16} /></button>
                      <button className="admin-action-btn admin-action-btn--danger" title="Delete" onClick={() => handleDelete(product.id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="admin-pagination">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}><ChevronLeft size={16} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} className={currentPage === page ? "active" : ""} onClick={() => setCurrentPage(page)}>{page}</button>
            ))}
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}><ChevronRight size={16} /></button>
          </div>
        )}
      </div>

      {(showAddModal || editingProduct) && (
        <ProductEditModal
          product={editingProduct}
          onClose={() => { setShowAddModal(false); setEditingProduct(null); }}
          onSave={(product) => {
            if (editingProduct) {
              onProductsChange(products.map((p) => (p.id === product.id ? product : p)));
            } else {
              onProductsChange([...products, product]);
            }
            setShowAddModal(false); setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

/* ============================================================
   ORDERS
   ============================================================ */
const AdminOrders: FC<{ orders: any[]; onOrdersChange: (o: any[]) => void }> = ({ orders, onOrdersChange }) => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const statuses = ["all", "pending", "processing", "shipped", "delivered", "cancelled"];
  const statusIcons: Record<string, any> = { pending: Clock, processing: Layers, shipped: Truck, delivered: CheckCircle, cancelled: XCircle };

  const filtered = orders.filter((o) => {
    const matchesStatus = statusFilter === "all" || o.status === statusFilter;
    const matchesSearch = !searchQuery || o.id?.toString().includes(searchQuery) || o.customer_name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="admin-orders">
      <div className="admin-toolbar">
        <div className="admin-toolbar-left">
          <div className="admin-search-bar admin-search-bar--lg">
            <Search size={16} />
            <input type="text" placeholder="Search orders..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="admin-status-filters">
            {statuses.map((s) => (
              <button key={s} className={`admin-status-filter ${statusFilter === s ? "active" : ""}`} onClick={() => setStatusFilter(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</button>
            ))}
          </div>
        </div>
        <div className="admin-toolbar-right">
          <button className="admin-btn admin-btn--secondary"><Download size={16} /> Export</button>
        </div>
      </div>

      <div className="admin-table-card admin-table-card--full">
        <div className="admin-table-wrapper">
          <table className="admin-table admin-table--orders">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {paginated.length > 0 ? paginated.map((order, i) => {
                const StatusIcon = statusIcons[order.status || "pending"] || Clock;
                return (
                  <tr key={order.id || i}>
                    <td className="admin-order-id">#{order.id || `ORD-${1000 + i}`}</td>
                    <td>
                      <div className="admin-customer-cell">
                        <div className="admin-customer-avatar">{(order.customer_name || order.customer || "G").charAt(0)}</div>
                        <span>{order.customer_name || order.customer || "Guest"}</span>
                      </div>
                    </td>
                    <td>{order.items?.length || 1} items</td>
                    <td className="admin-order-total">${(order.total_amount || order.total || 0).toFixed(2)}</td>
                    <td>{order.created_at || order.date || "2024-06-20"}</td>
                    <td><span className={`admin-status-badge admin-status--${order.status || "pending"}`}><StatusIcon size={14} />{order.status || "Pending"}</span></td>
                    <td>
                      <div className="admin-actions">
                        <button className="admin-action-btn" title="View"><Eye size={16} /></button>
                        <button className="admin-action-btn" title="Edit"><Edit3 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                );
              }) : <tr><td colSpan={7} className="admin-empty-cell">No orders found</td></tr>}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="admin-pagination">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}><ChevronLeft size={16} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} className={currentPage === page ? "active" : ""} onClick={() => setCurrentPage(page)}>{page}</button>
            ))}
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}><ChevronRight size={16} /></button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   CUSTOMERS
   ============================================================ */
const AdminCustomers: FC<{ customers: any[]; onCustomersChange: (c: any[]) => void }> = ({ customers, onCustomersChange }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filtered = customers.filter((c) =>
    !searchQuery || c.name?.toLowerCase().includes(searchQuery.toLowerCase()) || c.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="admin-customers">
      <div className="admin-toolbar">
        <div className="admin-toolbar-left">
          <div className="admin-search-bar admin-search-bar--lg">
            <Search size={16} />
            <input type="text" placeholder="Search customers..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </div>
        <div className="admin-toolbar-right">
          <button className="admin-btn admin-btn--secondary"><Download size={16} /> Export</button>
          <button className="admin-btn admin-btn--primary"><UserPlus size={16} /> Add Customer</button>
        </div>
      </div>

      <div className="admin-table-card admin-table-card--full">
        <div className="admin-table-wrapper">
          <table className="admin-table admin-table--customers">
            <thead><tr><th>Customer</th><th>Email</th><th>Orders</th><th>Total Spent</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {paginated.length > 0 ? paginated.map((customer, i) => (
                <tr key={customer.id || i}>
                  <td>
                    <div className="admin-customer-cell">
                      <div className="admin-customer-avatar admin-customer-avatar--lg">{(customer.name || "U").charAt(0)}</div>
                      <div>
                        <p className="admin-customer-name">{customer.name || "Unknown"}</p>
                        <p className="admin-customer-id">ID: {customer.id || i + 1}</p>
                      </div>
                    </div>
                  </td>
                  <td>{customer.email || "N/A"}</td>
                  <td>{customer.orders || 0}</td>
                  <td>${(customer.totalSpent || 0).toFixed(2)}</td>
                  <td>{customer.created_at || customer.joined || "2024-01-01"}</td>
                  <td><span className={`admin-status-badge ${customer.role === "admin" ? "admin-status--active" : "admin-status--inactive"}`}>{customer.role === "admin" ? "Admin" : "Customer"}</span></td>
                  <td>
                    <div className="admin-actions">
                      <button className="admin-action-btn" title="View"><Eye size={16} /></button>
                      <button className="admin-action-btn" title="Edit"><Edit3 size={16} /></button>
                      <button className="admin-action-btn admin-action-btn--danger" title="Delete"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              )) : <tr><td colSpan={7} className="admin-empty-cell">No customers found</td></tr>}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="admin-pagination">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}><ChevronLeft size={16} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} className={currentPage === page ? "active" : ""} onClick={() => setCurrentPage(page)}>{page}</button>
            ))}
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}><ChevronRight size={16} /></button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   ANALYTICS
   ============================================================ */
const AdminAnalytics: FC<{ products: any[]; orders: any[] }> = ({ products, orders }) => {
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total_amount || o.total || 0), 0);
  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;
  const totalSales = orders.reduce((sum, o) => sum + (o.items?.length || 1), 0);

  const categoryData = products.reduce((acc: Record<string, number>, p) => {
    const cat = p.category || "Uncategorized";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="admin-analytics">
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: "#ecfdf5", color: "#10b981" }}><DollarSign size={22} /></div>
          <div className="admin-stat-info"><p className="admin-stat-label">Total Revenue</p><h3 className="admin-stat-value">${totalRevenue.toFixed(2)}</h3></div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: "#eff6ff", color: "#3b82f6" }}><ShoppingBag size={22} /></div>
          <div className="admin-stat-info"><p className="admin-stat-label">Total Orders</p><h3 className="admin-stat-value">{orders.length}</h3></div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: "#fffbeb", color: "#f59e0b" }}><BarChart3 size={22} /></div>
          <div className="admin-stat-info"><p className="admin-stat-label">Avg. Order Value</p><h3 className="admin-stat-value">${avgOrderValue.toFixed(2)}</h3></div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: "#f5f3ff", color: "#8b5cf6" }}><Package size={22} /></div>
          <div className="admin-stat-info"><p className="admin-stat-label">Total Sales</p><h3 className="admin-stat-value">{totalSales}</h3></div>
        </div>
      </div>

      <div className="admin-charts-row">
        <div className="admin-chart-card">
          <div className="admin-chart-header"><h3>Sales Trend</h3><select className="admin-chart-filter"><option>Last 7 Days</option><option>Last 30 Days</option><option>This Year</option></select></div>
          <div className="admin-chart-placeholder"><LineChartSVG /></div>
        </div>
        <div className="admin-chart-card">
          <div className="admin-chart-header"><h3>Products by Category</h3></div>
          <div className="admin-category-bars">
            {Object.entries(categoryData).map(([cat, count]) => {
              const max = Math.max(...Object.values(categoryData));
              const pct = max > 0 ? (count / max) * 100 : 0;
              return (
                <div key={cat} className="admin-category-bar">
                  <div className="admin-category-bar-header"><span>{cat}</span><span>{count} products</span></div>
                  <div className="admin-category-bar-track"><div className="admin-category-bar-fill" style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="admin-chart-card">
        <div className="admin-chart-header"><h3>Top Performing Products</h3></div>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Sales</th><th>Revenue</th></tr></thead>
            <tbody>
              {[...products].sort((a, b) => (b.sales || 0) - (a.sales || 0)).slice(0, 10).map((p) => (
                <tr key={p.id}>
                  <td><div className="admin-product-cell"><img src={p.image} alt={p.title} /><span>{p.title}</span></div></td>
                  <td>{p.category || "Uncategorized"}</td>
                  <td>${typeof p.price === "number" ? p.price.toFixed(2) : p.price}</td>
                  <td>{p.sales || 0}</td>
                  <td>${((typeof p.price === "number" ? p.price : parseFloat(p.price?.replace("$", "") || 0)) * (p.sales || 0)).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   SETTINGS
   ============================================================ */
const AdminSettings: FC = () => {
  const [activeTab, setActiveTab] = useState("general");
  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "store", label: "Store", icon: ShoppingBag },
    { id: "payment", label: "Payment", icon: DollarSign },
    { id: "shipping", label: "Shipping", icon: Truck },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  return (
    <div className="admin-settings">
      <div className="admin-settings-tabs">
        {tabs.map((tab) => (
          <button key={tab.id} className={`admin-settings-tab ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}>
            <tab.icon size={18} />{tab.label}
          </button>
        ))}
      </div>
      <div className="admin-settings-content">
        {activeTab === "general" && (
          <div className="admin-settings-section">
            <h3>General Settings</h3>
            <div className="admin-form-grid">
              <div className="admin-form-group"><label>Store Name</label><input type="text" defaultValue="Ecommerce" /></div>
              <div className="admin-form-group"><label>Store Email</label><input type="email" defaultValue="support@ecommerce.com" /></div>
              <div className="admin-form-group admin-form-group--full"><label>Store Description</label><textarea rows={3} defaultValue="Premium Ecommerce Experience" /></div>
              <div className="admin-form-group"><label>Currency</label><select defaultValue="USD"><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option><option value="NGN">NGN (₦)</option></select></div>
              <div className="admin-form-group"><label>Timezone</label><select defaultValue="UTC"><option value="UTC">UTC</option><option value="WAT">WAT (Africa/Lagos)</option><option value="EST">EST</option><option value="PST">PST</option></select></div>
            </div>
            <div className="admin-form-actions"><button className="admin-btn admin-btn--primary">Save Changes</button></div>
          </div>
        )}
        {activeTab === "store" && (
          <div className="admin-settings-section">
            <h3>Store Settings</h3>
            <div className="admin-form-grid">
              <div className="admin-form-group"><label>Products Per Page</label><input type="number" defaultValue={12} /></div>
              <div className="admin-form-group"><label>Low Stock Threshold</label><input type="number" defaultValue={10} /></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" defaultChecked /><span className="admin-toggle" />Enable Guest Checkout</label></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" defaultChecked /><span className="admin-toggle" />Enable Product Reviews</label></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" /><span className="admin-toggle" />Maintenance Mode</label></div>
            </div>
            <div className="admin-form-actions"><button className="admin-btn admin-btn--primary">Save Changes</button></div>
          </div>
        )}
        {activeTab === "payment" && (
          <div className="admin-settings-section">
            <h3>Payment Settings</h3>
            <div className="admin-form-grid">
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" defaultChecked /><span className="admin-toggle" />Enable Cash on Delivery</label></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" defaultChecked /><span className="admin-toggle" />Enable WhatsApp Order</label></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" /><span className="admin-toggle" />Enable PayPal</label></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" /><span className="admin-toggle" />Enable Stripe</label></div>
              <div className="admin-form-group"><label>WhatsApp Number</label><input type="text" defaultValue="+2349047867135" /></div>
            </div>
            <div className="admin-form-actions"><button className="admin-btn admin-btn--primary">Save Changes</button></div>
          </div>
        )}
        {activeTab === "shipping" && (
          <div className="admin-settings-section">
            <h3>Shipping Settings</h3>
            <div className="admin-form-grid">
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" defaultChecked /><span className="admin-toggle" />Enable Free Shipping</label></div>
              <div className="admin-form-group"><label>Free Shipping Threshold</label><input type="number" defaultValue={50} /></div>
              <div className="admin-form-group"><label>Standard Shipping Rate</label><input type="number" defaultValue={5.99} /></div>
              <div className="admin-form-group"><label>Express Shipping Rate</label><input type="number" defaultValue={15.99} /></div>
            </div>
            <div className="admin-form-actions"><button className="admin-btn admin-btn--primary">Save Changes</button></div>
          </div>
        )}
        {activeTab === "notifications" && (
          <div className="admin-settings-section">
            <h3>Notification Settings</h3>
            <div className="admin-form-grid">
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" defaultChecked /><span className="admin-toggle" />New Order Notifications</label></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" defaultChecked /><span className="admin-toggle" />Low Stock Alerts</label></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" /><span className="admin-toggle" />Customer Registration Alerts</label></div>
              <div className="admin-form-group admin-form-group--full"><label className="admin-toggle-label"><input type="checkbox" defaultChecked /><span className="admin-toggle" />Weekly Reports</label></div>
            </div>
            <div className="admin-form-actions"><button className="admin-btn admin-btn--primary">Save Changes</button></div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   PRODUCT EDIT MODAL
   ============================================================ */
const ProductEditModal: FC<{ product: any | null; onClose: () => void; onSave: (p: any) => void }> = ({
  product,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    title: product?.title || "",
    description: product?.description || "",
    price: product?.price || "",
    category: product?.category || "",
    stock: product?.stock || 0,
    image: product?.image || "",
    colors: product?.colors?.join(", ") || "",
    sizes: product?.sizes?.join(", ") || "",
  });

  const isEditing = !!product;

  const handleSubmit = async () => {
    const data = {
      ...formData,
      price: parseFloat(formData.price as string) || 0,
      colors: formData.colors.split(",").map((c: string) => c.trim()).filter(Boolean),
      sizes: formData.sizes.split(",").map((s: string) => s.trim()).filter(Boolean),
    };

    if (isEditing) {
      const res = await api.adminUpdateProduct(product.id, data);
      if (!res.error) onSave({ ...product, ...data });
    } else {
      const res = await api.adminCreateProduct(data);
      if (!res.error && res.data?.id) onSave({ ...data, id: res.data.id });
    }
  };

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header"><h3>{isEditing ? "Edit Product" : "Add New Product"}</h3><button className="admin-modal-close" onClick={onClose}><X size={20} /></button></div>
        <div className="admin-modal-body">
          <div className="admin-form-grid">
            <div className="admin-form-group admin-form-group--full">
              <label>Product Image</label>
              <div className="admin-image-upload">
                {formData.image ? <img src={formData.image} alt="Preview" /> : <div className="admin-image-upload-placeholder"><ImageIcon size={32} /><span>Click to upload or drag & drop</span></div>}
              </div>
            </div>
            <div className="admin-form-group admin-form-group--full"><label>Product Name</label><input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Enter product name" /></div>
            <div className="admin-form-group admin-form-group--full"><label>Description</label><textarea rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Enter product description" /></div>
            <div className="admin-form-group"><label>Price</label><input type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} placeholder="0.00" /></div>
            <div className="admin-form-group"><label>Category</label><select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}><option value="">Select category</option><option value="shoes">Shoes</option><option value="bags">Bags</option><option value="clothes">Clothes</option><option value="watches">Watches</option><option value="jewelry">Jewelry</option><option value="perfumes">Perfumes</option></select></div>
            <div className="admin-form-group"><label>Stock Quantity</label><input type="number" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })} placeholder="0" /></div>
            <div className="admin-form-group"><label>Colors (comma separated)</label><input type="text" value={formData.colors} onChange={(e) => setFormData({ ...formData, colors: e.target.value })} placeholder="Red, Blue, Black" /></div>
            <div className="admin-form-group"><label>Sizes (comma separated)</label><input type="text" value={formData.sizes} onChange={(e) => setFormData({ ...formData, sizes: e.target.value })} placeholder="S, M, L, XL" /></div>
          </div>
        </div>
        <div className="admin-modal-footer">
          <button className="admin-btn admin-btn--secondary" onClick={onClose}>Cancel</button>
          <button className="admin-btn admin-btn--primary" onClick={handleSubmit}>{isEditing ? "Save Changes" : "Create Product"}</button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   SVG CHART COMPONENTS
   ============================================================ */
const BarChartSVG: FC = () => (
  <svg viewBox="0 0 400 150" className="admin-svg-chart">
    <defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" /><stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" /></linearGradient></defs>
    {[{ h: 60, l: "Mon" }, { h: 90, l: "Tue" }, { h: 45, l: "Wed" }, { h: 120, l: "Thu" }, { h: 75, l: "Fri" }, { h: 100, l: "Sat" }, { h: 55, l: "Sun" }].map((bar, i) => (
      <g key={i}><rect x={30 + i * 50} y={130 - bar.h} width="35" height={bar.h} rx="4" fill="url(#barGrad)" /><text x={47 + i * 50} y="145" textAnchor="middle" fontSize="10" fill="#9ca3af">{bar.l}</text></g>
    ))}
    <line x1="20" y1="130" x2="380" y2="130" stroke="#e5e7eb" strokeWidth="1" />
  </svg>
);

const DonutChartSVG: FC = () => (
  <svg viewBox="0 0 150 150" className="admin-svg-chart admin-svg-chart--donut">
    <circle cx="75" cy="75" r="50" fill="none" stroke="#3b82f6" strokeWidth="20" strokeDasharray="157 157" />
    <circle cx="75" cy="75" r="50" fill="none" stroke="#10b981" strokeWidth="20" strokeDasharray="94 220" strokeDashoffset="-157" />
    <circle cx="75" cy="75" r="50" fill="none" stroke="#f59e0b" strokeWidth="20" strokeDasharray="47 267" strokeDashoffset="-251" />
    <text x="75" y="70" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#1f2937">156</text>
    <text x="75" y="88" textAnchor="middle" fontSize="10" fill="#9ca3af">Orders</text>
  </svg>
);

const LineChartSVG: FC = () => (
  <svg viewBox="0 0 400 150" className="admin-svg-chart">
    <defs><linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" /><stop offset="100%" stopColor="#3b82f6" stopOpacity="0" /></linearGradient></defs>
    <path d="M20,100 L80,70 L140,85 L200,40 L260,55 L320,25 L380,45" fill="none" stroke="#3b82f6" strokeWidth="2" />
    <path d="M20,100 L80,70 L140,85 L200,40 L260,55 L320,25 L380,45 L380,130 L20,130 Z" fill="url(#lineGrad)" />
    {[{ x: 20, y: 100 }, { x: 80, y: 70 }, { x: 140, y: 85 }, { x: 200, y: 40 }, { x: 260, y: 55 }, { x: 320, y: 25 }, { x: 380, y: 45 }].map((pt, i) => (
      <circle key={i} cx={pt.x} cy={pt.y} r="4" fill="#3b82f6" stroke="white" strokeWidth="2" />
    ))}
    <line x1="20" y1="130" x2="380" y2="130" stroke="#e5e7eb" strokeWidth="1" />
  </svg>
);

/* ============================================================
   SINGLE DEFAULT EXPORT
   ============================================================ */
export default AdminPanel;
