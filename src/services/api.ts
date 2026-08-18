const API_URL = 'http://localhost/ecommerce-backend';

const getToken = () => localStorage.getItem('token');

const fetchWithAuth = (url: string, options: RequestInit = {}) => {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string> || {}),
  };

  return fetch(url, { ...options, headers });
};

export const api = {
  // Auth
  register: (data: { name: string; email: string; password: string }) =>
    fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  login: (data: { email: string; password: string }) =>
    fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  me: () => fetchWithAuth(`${API_URL}/me`).then(r => r.json()),

  // Products
  getProducts: (params = '') =>
    fetch(`${API_URL}/products${params}`).then(r => r.json()),

  getProduct: (id: string) =>
    fetch(`${API_URL}/products/${id}`).then(r => r.json()),

  getCategories: () =>
    fetch(`${API_URL}/categories`).then(r => r.json()),

  // Cart
  getCart: () => fetchWithAuth(`${API_URL}/cart`).then(r => r.json()),

  addToCart: (data: { product_id: string; quantity?: number; variant_color?: string; variant_size?: string }) =>
    fetchWithAuth(`${API_URL}/cart`, {
      method: 'POST',
      body: JSON.stringify(data),
    }).then(r => r.json()),

  updateCartItem: (cartId: number, quantity: number) =>
    fetchWithAuth(`${API_URL}/cart/${cartId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    }).then(r => r.json()),

  removeCartItem: (cartId: number) =>
    fetchWithAuth(`${API_URL}/cart/${cartId}`, {
      method: 'DELETE',
    }).then(r => r.json()),

  // Orders
  getOrders: () => fetchWithAuth(`${API_URL}/orders`).then(r => r.json()),

  createOrder: (shippingAddress: string) =>
    fetchWithAuth(`${API_URL}/orders`, {
      method: 'POST',
      body: JSON.stringify({ shipping_address: shippingAddress }),
    }).then(r => r.json()),

  // Admin endpoints
  adminDashboard: () => fetchWithAuth(`${API_URL}/admin/dashboard`).then(r => r.json()),

  adminUsers: (page = 1, limit = 50) =>
    fetchWithAuth(`${API_URL}/admin/users?page=${page}&limit=${limit}`).then(r => r.json()),

  adminUpdateUserRole: (userId: number, role: string) =>
    fetchWithAuth(`${API_URL}/admin/users/${userId}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    }).then(r => r.json()),

  adminDeleteUser: (userId: number) =>
    fetchWithAuth(`${API_URL}/admin/users/${userId}`, {
      method: 'DELETE',
    }).then(r => r.json()),

  adminOrders: (page = 1, limit = 50) =>
    fetchWithAuth(`${API_URL}/admin/orders?page=${page}&limit=${limit}`).then(r => r.json()),

  adminCreateProduct: (data: any) =>
    fetchWithAuth(`${API_URL}/admin/products`, {
      method: 'POST',
      body: JSON.stringify(data),
    }).then(r => r.json()),

  adminUpdateProduct: (id: string, data: any) =>
    fetchWithAuth(`${API_URL}/admin/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }).then(r => r.json()),

  adminDeleteProduct: (id: string) =>
    fetchWithAuth(`${API_URL}/admin/products/${id}`, {
      method: 'DELETE',
    }).then(r => r.json()),
};

// Helper to check if current user is admin
export const isAdmin = (): boolean => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.role === 'admin';
  } catch {
    return false;
  }
};

// Helper to get current user
export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    return null;
  }
};