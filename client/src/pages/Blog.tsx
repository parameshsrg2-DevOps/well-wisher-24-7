import React from 'react';

function Blog() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-primary mb-12">
          Blog & Articles
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Blog Post 1 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            <div className="p-6">
              <span className="text-gray-500 text-sm mb-3">December 20, 2024</span>
              <h3 className="text-xl font-medium text-primary mb-3">
                How to Keep Your Home Pest-Free This Winter
              </h3>
              <p className="text-gray-600 text-sm">
                Winter brings unique pest challenges. Learn how to protect your home...
              </p>
              <a
                href="/contact"
                className="mt-4 inline-block text-primary font-medium"
              >
                Read More
              </a>
            </div>
          </div>

          {/* Blog Post 2 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            <div className="p-6">
              <span className="text-gray-500 text-sm mb-3">December 15, 2024</span>
              <h3 className="text-xl font-medium text-primary mb-3">
                Signs You Have a Termite Problem and How to Handle It
              </h3>
              <p className="text-gray-600 text-sm">
                Termites can cause significant damage if left unchecked. Here are the warning signs...
              </p>
              <a
                href="/contact"
                className="mt-4 inline-block text-primary font-medium"
              >
                Read More
              </a>
            </div>
          </div>

          {/* Blog Post 3 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            <div className="p-6">
              <span className="text-gray-500 text-sm mb-3">December 10, 2024</span>
              <h3 className="text-xl font-medium text-primary mb-3">
                Natural Pest Prevention Tips for Your Home
              </h3>
              <p className="text-gray-600 text-sm">
                Discover eco-friendly methods to keep pests away without harsh chemicals...
              </p>
              <a
                href="/contact"
                className="mt-4 inline-block text-primary font-medium"
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blog;