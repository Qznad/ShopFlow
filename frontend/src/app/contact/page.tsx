import Navbar from '@/components/Navbar';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
        <div className="mt-6 rounded-lg bg-white p-6 shadow">
          <p className="text-gray-700">Email: support@shopflow.com</p>
          <p className="mt-2 text-gray-700">Phone: +234 800 000 0000</p>
          <p className="mt-2 text-gray-700">Support hours: Monday to Friday, 9:00 AM to 5:00 PM</p>
        </div>
      </div>
    </div>
  );
}
