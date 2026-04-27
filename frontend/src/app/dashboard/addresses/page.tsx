'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import DashboardTabs from '@/components/DashboardTabs';
import { apiService } from '@/services/api';
import { Address, AddressRequest } from '@/types';
import { useAuth } from '@/contexts/AuthContext';

const emptyForm: AddressRequest = {
  rue: '',
  ville: '',
  codePostal: '',
  pays: '',
  principal: false,
};

export default function AddressesPage() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [form, setForm] = useState<AddressRequest>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadAddresses = async () => {
    try {
      setLoading(true);
      const data = await apiService.getAddresses();
      setAddresses(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not load addresses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadAddresses();
    }
  }, [user]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    try {
      if (editingId) {
        await apiService.updateAddress(editingId, form);
        setMessage('Address updated.');
      } else {
        await apiService.createAddress(form);
        setMessage('Address added.');
      }
      resetForm();
      await loadAddresses();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not save address.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (address: Address) => {
    setEditingId(address.id);
    setForm({
      rue: address.rue,
      ville: address.ville,
      codePostal: address.codePostal,
      pays: address.pays,
      principal: address.principal,
    });
  };

  const handleDelete = async (id: number) => {
    try {
      await apiService.deleteAddress(id);
      setMessage('Address deleted.');
      await loadAddresses();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not delete address.');
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Addresses</h1>
        <p className="mb-8 text-gray-600">Manage your shipping information.</p>
        <DashboardTabs />

        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-gray-900">Saved addresses</h2>
            <div className="mt-4 space-y-4">
              {loading ? (
                <div className="h-24 animate-pulse rounded-lg bg-gray-100" />
              ) : addresses.length === 0 ? (
                <p className="text-sm text-gray-600">No addresses saved yet.</p>
              ) : (
                addresses.map((address) => (
                  <div key={address.id} className="rounded-lg border border-gray-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-gray-900">{address.rue}</p>
                        <p className="mt-1 text-sm text-gray-600">
                          {address.ville}, {address.codePostal}
                        </p>
                        <p className="text-sm text-gray-600">{address.pays}</p>
                        {address.principal && (
                          <span className="mt-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                            Primary
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(address)} className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(address.id)} className="rounded-md border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-gray-900">
              {editingId ? 'Edit address' : 'Add address'}
            </h2>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              {message && <div className="rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>}
              {error && <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

              <div>
                <label className="block text-sm font-medium text-gray-700">Street</label>
                <input
                  value={form.rue}
                  onChange={(e) => setForm({ ...form, rue: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">City</label>
                  <input
                    value={form.ville}
                    onChange={(e) => setForm({ ...form, ville: e.target.value })}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Postal code</label>
                  <input
                    value={form.codePostal}
                    onChange={(e) => setForm({ ...form, codePostal: e.target.value })}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Country</label>
                <input
                  value={form.pays}
                  onChange={(e) => setForm({ ...form, pays: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
              <label className="flex items-center gap-3 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={Boolean(form.principal)}
                  onChange={(e) => setForm({ ...form, principal: e.target.checked })}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                Set as primary address
              </label>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingId ? 'Update address' : 'Add address'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
