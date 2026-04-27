'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import DashboardTabs from '@/components/DashboardTabs';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setPrenom(user.prenom);
      setNom(user.nom);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const updatedUser = await apiService.updateProfile({ prenom, nom });
      setUser({
        ...updatedUser,
        role: updatedUser.role as 'ADMIN' | 'SELLER' | 'CUSTOMER',
        dateCreation: user?.dateCreation || new Date().toISOString(),
      });
      setMessage('Profile updated successfully.');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not update profile.');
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
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Profile</h1>
        <p className="mb-8 text-gray-600">Keep your account details up to date.</p>
        <DashboardTabs />

        <div className="rounded-lg bg-white p-6 shadow">
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="mt-1 font-medium text-gray-900">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Role</p>
              <p className="mt-1 font-medium text-gray-900">{user.role}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {message && <div className="rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>}
            {error && <div className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prenom" className="block text-sm font-medium text-gray-700">First name</label>
                <input
                  id="prenom"
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-gray-700">Last name</label>
                <input
                  id="nom"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save profile'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
