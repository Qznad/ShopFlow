import Navbar from '@/components/Navbar';

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Help Center</h1>
        <div className="mt-6 space-y-4">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-lg font-semibold text-gray-900">How do I create an account?</h2>
            <p className="mt-2 text-gray-600">Use the register page and choose whether you want a customer or seller account.</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-lg font-semibold text-gray-900">How do I place an order?</h2>
            <p className="mt-2 text-gray-600">Add products to your cart, open the cart page, and complete checkout.</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-lg font-semibold text-gray-900">How do I manage my orders?</h2>
            <p className="mt-2 text-gray-600">Open your dashboard or orders page to view recent purchases and statuses.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
