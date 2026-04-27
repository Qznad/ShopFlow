'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import DashboardTabs from '@/components/DashboardTabs';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';
import { Category, Product } from '@/types';

type ProductForm = {
  nom: string;
  description: string;
  prix: string;
  prixPromo: string;
  stock: string;
  image: string;
  categoryId: string;
};

const emptyForm: ProductForm = {
  nom: '',
  description: '',
  prix: '',
  prixPromo: '',
  stock: '',
  image: '',
  categoryId: '',
};

export default function SellerProductsPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    if (!user) {
      return;
    }

    try {
      setLoading(true);
      const [productPage, categoryData] = await Promise.all([
        apiService.getProducts(0, 100, undefined, user.id),
        apiService.getRootCategories(),
      ]);
      setProducts(productPage.content || []);
      setCategories(categoryData);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not load seller products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'SELLER' || user?.role === 'ADMIN') {
      loadData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      nom: product.nom,
      description: product.description,
      prix: product.prix.toString(),
      prixPromo: product.prixPromo?.toString() || '',
      stock: product.stock.toString(),
      image: product.images?.[0] || '',
      categoryId: product.categories?.[0]?.id?.toString() || '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    const payload = {
      nom: form.nom,
      description: form.description,
      prix: Number(form.prix),
      stock: Number(form.stock),
      actif: true,
      images: form.image ? [form.image] : [],
      categories: form.categoryId ? [{ id: Number(form.categoryId) }] : [],
      seller: { id: user?.id },
    };
    const productPayload = form.prixPromo
      ? { ...payload, prixPromo: Number(form.prixPromo) }
      : payload;

    try {
      if (editingId) {
        await apiService.updateProduct(editingId, productPayload);
        setMessage('Product updated.');
      } else {
        await apiService.createProduct(productPayload);
        setMessage('Product created.');
      }
      resetForm();
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await apiService.deleteProduct(id);
      setMessage('Product deactivated.');
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not deactivate product.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Seller Products</h1>
        <p className="mb-8 text-gray-600">Create and manage the products in your shop.</p>
        <DashboardTabs />

        {user?.role !== 'SELLER' && user?.role !== 'ADMIN' ? (
          <div className="rounded-lg bg-white p-6 shadow">
            <p className="text-gray-600">This page is available to sellers and admins.</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="rounded-lg bg-white p-6 shadow">
              <h2 className="text-xl font-semibold text-gray-900">Your products</h2>
              <div className="mt-4 space-y-4">
                {loading ? (
                  <div className="h-24 animate-pulse rounded-lg bg-gray-100" />
                ) : products.length === 0 ? (
                  <p className="text-sm text-gray-600">No products yet.</p>
                ) : (
                  products.map((product) => (
                    <div key={product.id} className="flex items-start justify-between gap-4 rounded-lg border border-gray-200 p-4">
                      <div>
                        <p className="font-medium text-gray-900">{product.nom}</p>
                        <p className="mt-1 text-sm text-gray-600">{product.description}</p>
                        <p className="mt-2 text-sm text-gray-600">
                          ${product.prix.toFixed(2)} • {product.stock} in stock
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(product)} className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(product.id)} className="rounded-md border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                          Deactivate
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingId ? 'Edit product' : 'Add product'}
              </h2>
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                {message && <div className="rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>}
                {error && <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

                <input value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} placeholder="Product name" className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={4} className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input value={form.prix} onChange={(e) => setForm({ ...form, prix: e.target.value })} placeholder="Price" type="number" step="0.01" className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
                  <input value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="Stock" type="number" className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
                </div>
                <input value={form.prixPromo} onChange={(e) => setForm({ ...form, prixPromo: e.target.value })} placeholder="Promotional price (optional)" type="number" step="0.01" className="block w-full rounded-md border border-gray-300 px-3 py-2" />
                <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Image URL" className="block w-full rounded-md border border-gray-300 px-3 py-2" />
                <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="block w-full rounded-md border border-gray-300 px-3 py-2">
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.nom}</option>
                  ))}
                </select>

                <div className="flex flex-wrap gap-3">
                  <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                    {saving ? 'Saving...' : editingId ? 'Update product' : 'Create product'}
                  </button>
                  {editingId && (
                    <button type="button" onClick={resetForm} className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 hover:bg-gray-50">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
