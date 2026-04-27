'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import DashboardTabs from '@/components/DashboardTabs';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { apiService } from '@/services/api';
import { Order, Address, SellerProfile } from '@/types';

export default function DashboardPage() {
  const { user } = useAuth();
  const { itemCount, total } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [sellerProfile, setSellerProfile] = useState<SellerProfile | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }

    const load = async () => {
      try {
        const [orderData, addressData] = await Promise.all([
          apiService.getUserOrders(),
          apiService.getAddresses().catch(() => []),
        ]);
        setOrders(orderData);
        setAddresses(addressData);

        if (user.role === 'SELLER') {
          const profile = await apiService.getMySellerProfile().catch(() => null);
          setSellerProfile(profile);
        }
      } catch (error) {
        console.error('Error loading dashboard:', error);
      }
    };

    load();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-3 text-gray-600">Please sign in to view your dashboard.</p>
          <Link href="/login" className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700">
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mb-8 text-gray-600">Welcome back, {user.prenom}.</p>
        <DashboardTabs />

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow">
            <p className="text-sm text-gray-500">Orders placed</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{orders.length}</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow">
            <p className="text-sm text-gray-500">Cart items</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{itemCount}</p>
            <p className="mt-2 text-sm text-gray-600">${total.toFixed(2)} in cart</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow">
            <p className="text-sm text-gray-500">Saved addresses</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{addresses.length}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-gray-900">Recent orders</h2>
            <div className="mt-4 space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3">
                  <div>
                    <p className="font-medium text-gray-900">Order #{order.id}</p>
                    <p className="text-sm text-gray-600">{order.status}</p>
                  </div>
                  <p className="font-semibold text-gray-900">${order.total.toFixed(2)}</p>
                </div>
              ))}
              {orders.length === 0 && <p className="text-sm text-gray-600">No orders yet.</p>}
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-gray-900">Profile summary</h2>
            <div className="mt-4 space-y-3 text-sm text-gray-600">
              <p><span className="font-medium text-gray-900">Email:</span> {user.email}</p>
              <p><span className="font-medium text-gray-900">Role:</span> {user.role}</p>
              {user.role === 'SELLER' && (
                <p>
                  <span className="font-medium text-gray-900">Shop:</span>{' '}
                  {sellerProfile?.nomBoutique || 'No seller profile configured yet'}
                </p>
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/orders" className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">View orders</Link>
              <Link href="/cart" className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50">Open cart</Link>
              <Link href="/dashboard/profile" className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50">Edit profile</Link>
              <Link href="/dashboard/addresses" className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50">Manage addresses</Link>
              {user.role === 'SELLER' && (
                <Link href="/dashboard/seller-profile" className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50">Seller profile</Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
