'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Category } from '@/types';
import { apiService } from '@/services/api';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiService.getRootCategories();
        setCategories(data);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Categories</h1>

        {loading ? (
          <div className="h-40 animate-pulse rounded-lg bg-white shadow" />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div key={category.id} className="rounded-lg bg-white p-6 shadow">
                <h2 className="text-xl font-semibold text-gray-900">{category.nom}</h2>
                <p className="mt-2 text-sm text-gray-600">{category.description}</p>
                <Link href={`/products`} className="mt-4 inline-block text-sm font-medium text-blue-600 hover:text-blue-800">
                  Browse products
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
