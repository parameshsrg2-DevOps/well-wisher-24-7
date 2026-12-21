import React from 'react';

function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-primary mb-6">
              About Well Wisher 24/7
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              We provide professional pest control solutions for homes and businesses.
            </p>
            <ul className="space-y-4 text-gray-700">
              <li>
                <span className="font-medium">Mission:</span> To deliver safe, effective and long-lasting pest control solutions
              </li>
              <li>
                <span className="font-medium">Experience:</span> Years of expertise in pest management
              </li>
              <li>
                <span className="font-medium">Team:</span> Trained and certified technicians
              </li>
              <li>
                <span className="font-method">Service Area:</span> Hyderabad and surrounding areas
              </li>
            </ul>
            <a
              href="/contact"
              className="mt-6 inline-block text-primary font-medium"
            >
              Get in Touch
            </a>
          </div>
          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-white mb-6">Why Choose Us</h2>
            <ul className="space-y-3 text-gray-300">
              <li>✓ Safe and eco-friendly treatments</li>
              <li>✓ Certified and experienced technicians</li>
              <li>✓ 24/7 Emergency services available</li>
              <li>✓ Customer satisfaction guaranteed</li>
              <li>✓ Competitive pricing</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;