import React from 'react';

function Pricing() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-primary mb-12">Pricing Plans</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1 BHK */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-3xl font-bold text-primary mb-4">1 BHK</h3>
            <p className="text-4xl font-bold mb-6">₹1,299</p>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Basic pest control treatment</li>
              <li>✓ Kitchen and bathroom focus</li>
              <li>✓ 15-day warranty</li>
              <li>✓ Follow-up visit included</li>
            </ul>
            <a
              href="/contact"
              className="mt-6 inline-block text-primary font-medium"
            >
              Book Now
            </a>
          </div>

          {/* 2 BHK */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-3xl font-bold text-primary mb-4">2 BHK</h3>
            <p className="text-4xl font-bold mb-6">₹2,299</p>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Comprehensive pest control</li>
              <li>✓ All rooms treatment</li>
              <li>✓ 30-day warranty</li>
              <li>✓ Free inspection</li>
            </ul>
            <a
              href="/contact"
              className="mt-6 inline-block text-primary font-medium"
            >
              Book Now
            </a>
          </div>

          {/* 3 BHK */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-3xl font-bold text-primary mb-4">3 BHK</h3>
            <p className="text-4xl font-bold mb-6">₹3,299</p>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Full home pest control</li>
              <li>✓ Termite prevention</li>
              <li>✓ 45-day warranty</li>
              <li>✓ Monthly monitoring</li>
            </ul>
            <a
              href="/contact"
              className="mt-6 inline-block text-primary font-medium"
            >
              Book Now
            </a>
          </div>

          {/* 4 BHK */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-3xl font-bold text-primary mb-4">4 BHK</h3>
            <p className="text-4xl font-bold mb-6">₹4,299</p>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Complete home treatment</li>
              <li>✓ All pest types</li>
              <li>✓ 60-day warranty</li>
              <li>✓ Priority service</li>
            </ul>
            <a
              href="/contact"
              className="mt-6 inline-block text-primary font-medium"
            >
              Book Now
            </a>
          </div>

          {/* 5 BHK */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-3xl font-bold text-primary mb-4">5 BHK</h3>
            <p className="text-4xl font-bold mb-6">₹5,299</p>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Premium pest control</li>
              <li>✓ All inclusive</li>
              <li>✓ 90-day warranty</li>
              <li>✓ Dedicated technician</li>
            </ul>
            <a
              href="/contact"
              className="mt-6 inline-block text-primary font-medium"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;