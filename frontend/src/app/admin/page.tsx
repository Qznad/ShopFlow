'use client';

import { useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/Navbar';
import AdminTabs from '@/components/AdminTabs';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';
import { AdminReview, Category, Coupon, User } from '@/types';

export default function AdminPage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('users');
  const [users, setUsers] = useState<User[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [categoryForm, setCategoryForm] = useState({ id: 0, nom: '', description: '' });
  const [couponForm, setCouponForm] = useState({
    id: 0,
    code: '',
    type: 'PERCENT' as 'PERCENT' | 'FIXED',
    valeur: '',
    dateExpiration: '',
    usagesMax: '',
  });

  const loadData = async () => {
    if (user?.role !== 'ADMIN') {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const [userData, categoryPage, couponPage, reviewPage] = await Promise.all([
        apiService.getUsers(),
        apiService.getCategories(0, 100),
        apiService.getCoupons(0, 100),
        apiService.getAllReviews(0, 100),
      ]);
      setUsers(userData);
      setCategories(categoryPage.content || []);
      setCoupons(couponPage.content || []);
      setReviews(reviewPage.content || []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not load admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const sortedUsers = useMemo(() => users.slice().sort((a, b) => a.email.localeCompare(b.email)), [users]);

  const saveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (categoryForm.id) {
        await apiService.updateCategory(categoryForm.id, {
          nom: categoryForm.nom,
          description: categoryForm.description,
        });
        setMessage('Category updated.');
      } else {
        await apiService.createCategory({
          nom: categoryForm.nom,
          description: categoryForm.description,
        });
        setMessage('Category created.');
      }
      setCategoryForm({ id: 0, nom: '', description: '' });
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not save category.');
    }
  };

  const saveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        code: couponForm.code,
        type: couponForm.type,
        valeur: Number(couponForm.valeur),
        dateExpiration: couponForm.dateExpiration,
        usagesMax: Number(couponForm.usagesMax),
      };
      if (couponForm.id) {
        await apiService.updateCoupon(couponForm.id, payload);
        setMessage('Coupon updated.');
      } else {
        await apiService.createCoupon(payload);
        setMessage('Coupon created.');
      }
      setCouponForm({ id: 0, code: '', type: 'PERCENT', valeur: '', dateExpiration: '', usagesMax: '' });
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not save coupon.');
    }
  };

  if (user?.role !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="mb-8 text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">You do not have permission to view this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mb-8 text-gray-600">Manage users, categories, coupons, and reviews.</p>

        <AdminTabs active={activeSection} onChange={setActiveSection} />

        {message && <div className="mb-6 rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>}
        {error && <div className="mb-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

        {loading ? (
          <div className="h-48 animate-pulse rounded-lg bg-white shadow" />
        ) : activeSection === 'users' ? (
          <div className="rounded-lg bg-white shadow">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-semibold text-gray-900">Users</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {sortedUsers.map((listedUser) => (
                <div key={listedUser.id} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">{listedUser.prenom} {listedUser.nom}</p>
                    <p className="text-sm text-gray-600">{listedUser.email}</p>
                  </div>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">{listedUser.role}</span>
                </div>
              ))}
            </div>
          </div>
        ) : activeSection === 'categories' ? (
          <div className="grid gap-6 lg:grid-cols-[1fr,0.9fr]">
            <div className="rounded-lg bg-white p-6 shadow space-y-4">
              {categories.map((category) => (
                <div key={category.id} className="flex items-start justify-between rounded-lg border border-gray-200 p-4">
                  <div>
                    <p className="font-medium text-gray-900">{category.nom}</p>
                    <p className="text-sm text-gray-600">{category.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setCategoryForm({ id: category.id, nom: category.nom, description: category.description })} className="rounded-md border border-gray-300 px-3 py-2 text-sm">Edit</button>
                    <button onClick={async () => { await apiService.deleteCategory(category.id); setMessage('Category deleted.'); await loadData(); }} className="rounded-md border border-red-200 px-3 py-2 text-sm text-red-600">Delete</button>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={saveCategory} className="rounded-lg bg-white p-6 shadow space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">{categoryForm.id ? 'Edit category' : 'Add category'}</h2>
              <input value={categoryForm.nom} onChange={(e) => setCategoryForm({ ...categoryForm, nom: e.target.value })} placeholder="Category name" className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
              <textarea value={categoryForm.description} onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })} placeholder="Description" rows={4} className="block w-full rounded-md border border-gray-300 px-3 py-2" />
              <button type="submit" className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">{categoryForm.id ? 'Update category' : 'Create category'}</button>
            </form>
          </div>
        ) : activeSection === 'coupons' ? (
          <div className="grid gap-6 lg:grid-cols-[1fr,0.95fr]">
            <div className="rounded-lg bg-white p-6 shadow space-y-4">
              {coupons.map((coupon) => (
                <div key={coupon.id} className="flex items-start justify-between rounded-lg border border-gray-200 p-4">
                  <div>
                    <p className="font-medium text-gray-900">{coupon.code}</p>
                    <p className="text-sm text-gray-600">{coupon.type} • {coupon.valeur}</p>
                    <p className="text-sm text-gray-600">{coupon.usagesActuels}/{coupon.usagesMax} uses</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setCouponForm({ id: coupon.id, code: coupon.code, type: coupon.type, valeur: String(coupon.valeur), dateExpiration: coupon.dateExpiration.slice(0, 16), usagesMax: String(coupon.usagesMax) })} className="rounded-md border border-gray-300 px-3 py-2 text-sm">Edit</button>
                    <button onClick={async () => { await apiService.deleteCoupon(coupon.id); setMessage('Coupon deleted.'); await loadData(); }} className="rounded-md border border-red-200 px-3 py-2 text-sm text-red-600">Delete</button>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={saveCoupon} className="rounded-lg bg-white p-6 shadow space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">{couponForm.id ? 'Edit coupon' : 'Add coupon'}</h2>
              <input value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })} placeholder="Coupon code" className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
              <div className="grid gap-4 sm:grid-cols-2">
                <select value={couponForm.type} onChange={(e) => setCouponForm({ ...couponForm, type: e.target.value as 'PERCENT' | 'FIXED' })} className="block w-full rounded-md border border-gray-300 px-3 py-2">
                  <option value="PERCENT">Percent</option>
                  <option value="FIXED">Fixed</option>
                </select>
                <input value={couponForm.valeur} onChange={(e) => setCouponForm({ ...couponForm, valeur: e.target.value })} placeholder="Value" type="number" step="0.01" className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input value={couponForm.dateExpiration} onChange={(e) => setCouponForm({ ...couponForm, dateExpiration: e.target.value })} type="datetime-local" className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
                <input value={couponForm.usagesMax} onChange={(e) => setCouponForm({ ...couponForm, usagesMax: e.target.value })} placeholder="Max usages" type="number" className="block w-full rounded-md border border-gray-300 px-3 py-2" required />
              </div>
              <button type="submit" className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">{couponForm.id ? 'Update coupon' : 'Create coupon'}</button>
            </form>
          </div>
        ) : (
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-gray-900">Review moderation</h2>
            <div className="mt-4 space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="flex items-start justify-between rounded-lg border border-gray-200 p-4">
                  <div>
                    <p className="font-medium text-gray-900">{review.customerName}</p>
                    <p className="text-sm text-gray-600">Product #{review.productId} • {review.note}/5</p>
                    <p className="mt-2 text-sm text-gray-700">{review.commentaire}</p>
                    <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-medium ${review.approuve ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {review.approuve ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {!review.approuve && (
                      <button onClick={async () => { await apiService.approveReview(review.id); setMessage('Review approved.'); await loadData(); }} className="rounded-md border border-blue-200 px-3 py-2 text-sm text-blue-600">
                        Approve
                      </button>
                    )}
                    <button onClick={async () => { await apiService.deleteReview(review.id); setMessage('Review deleted.'); await loadData(); }} className="rounded-md border border-red-200 px-3 py-2 text-sm text-red-600">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {reviews.length === 0 && <p className="text-sm text-gray-600">No reviews available.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
