'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/profile', label: 'Profile' },
  { href: '/dashboard/addresses', label: 'Addresses' },
  { href: '/dashboard/seller-products', label: 'Products' },
  { href: '/dashboard/seller-profile', label: 'Seller Profile' },
];

export default function DashboardTabs() {
  const pathname = usePathname();

  return (
    <div className="mb-8 overflow-x-auto">
      <div className="inline-flex min-w-full gap-2 rounded-lg bg-white p-2 shadow-sm">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
