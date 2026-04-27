'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import DashboardTabs from '@/components/DashboardTabs';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';
import { SellerProfileRequest } from '@/types';

const emptyProfile: SellerProfileRequest = {
  nomBoutique: '',
  description: '',
  logo: '',
};

export default function SellerProfilePage() {
  const { user } = useAuth();
  const [form, setForm] = useState<SellerProfileRequest>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      if (user?.role !== 'SELLER') {
        setLoading(false);
        return;
      }

      try {
        const profile = await apiService.getMySellerProfile();
        setForm({
          nomBoutique: profile.nomBoutique || '',
          description: profile.description || '',
          logo: profile.logo || '',
        });
      } catch {
        setForm(emptyProfile);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      await apiService.saveMySellerProfile(form);
      setMessage('Seller profile saved.');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not save seller profile.');
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Seller Profile</h1>
        <p className="mb-8 text-gray-600">Set up the public face of your shop.</p>
        <DashboardTabs />

        {user.role !== 'SELLER' ? (
          <div className="rounded-lg bg-white p-6 shadow">
            <p className="text-gray-600">This page is available for seller accounts only.</p>
          </div>
        ) : loading ? (
          <div className="h-64 animate-pulse rounded-lg bg-white shadow" />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr,0.85fr]">
            <form onSubmit={handleSubmit} className="rounded-lg bg-white p-6 shadow space-y-4">
              {message && <div className="rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>}
              {error && <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

              <div>
                <label className="block text-sm font-medium text-gray-700">Shop name</label>
                <input
                  value={form.nomBoutique}
                  onChange={(e) => setForm({ ...form, nomBoutique: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={6}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Logo URL</label>
                <input
                  value={form.logo}
                  onChange={(e) => setForm({ ...form, logo: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  placeholder="https://example.com/logo.png"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save seller profile'}
              </button>
            </form>

            <div className="rounded-lg bg-white p-6 shadow">
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500">Preview</p>
              <div className="mt-4 rounded-lg border border-gray-200 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-gray-100">
                    {form.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={form.logo} alt={form.nomBoutique || 'Shop logo'} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-xl font-semibold text-gray-400">
                        {(form.nomBoutique || 'S').slice(0, 1).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{form.nomBoutique || 'Your shop name'}</h2>
                    <p className="text-sm text-gray-600">{user.prenom} {user.nom}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-gray-600">
                  {form.description || 'Your shop description will appear here.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
