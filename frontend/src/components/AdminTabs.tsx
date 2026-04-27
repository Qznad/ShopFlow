'use client';

import { useState } from 'react';

const sections = [
  { id: 'users', label: 'Users' },
  { id: 'categories', label: 'Categories' },
  { id: 'coupons', label: 'Coupons' },
  { id: 'reviews', label: 'Reviews' },
];

export default function AdminTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (section: string) => void;
}) {
  return (
    <div className="mb-8 overflow-x-auto">
      <div className="inline-flex gap-2 rounded-lg bg-white p-2 shadow-sm">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => onChange(section.id)}
            className={`rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap ${
              active === section.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>
    </div>
  );
}
