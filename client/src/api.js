const BASE = '/api/expenses';

async function request(url, options = {}) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const detail = data?.errors?.map((e) => e.message).join(', ');
    throw new Error(detail || data?.message || 'Request failed');
  }
  return data;
}

export const CATEGORIES = ['Food', 'Transport', 'Rent', 'Shopping', 'Bills', 'Health', 'Other'];
export const getExpenses = (category = '') => request(category ? `${BASE}?category=${category}` : BASE);
export const getSummary = () => request(`${BASE}/summary`);
export const createExpense = (body) => request(BASE, { method: 'POST', body: JSON.stringify(body) });
export const updateExpense = (id, body) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const deleteExpense = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
