import React from 'react';

interface Service {
  id: string;
  name: string;
  category: string;
}

const services: Service[] = [
  { id: 'termites', name: 'Termite Control', category: 'Pest Control' },
  { id: 'cockroaches', name: 'Cockroach Control', category: 'Pest Control' },
  { id: 'bedbugs', name: 'Bed Bug Control', category: 'Pest Control' },
  { id: 'mosquito', name: 'Mosquito Control', category: 'Pest Control' },
  { id: 'rodent', name: 'Rodent Control', category: 'Pest Control' },
  { id: 'ants', name: 'Ant Control', category: 'Pest Control' },
  { id: 'lizard', name: 'Lizard Control', category: 'Pest Control' },
  { id: 'termpiping', name: 'Termite Piping System', category: 'Pest Control' },
  { id: 'waterproofing', name: 'Waterproofing Services', category: 'Home Services' },
  { id: 'painting', name: 'Painting Services', category: 'Home Services' },
];

function Services() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-primary mb-12">Our Services</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-medium text-primary mb-2">
                  {service.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  Professional {service.category} services
                </p>
              </div>
              <div className="p-6 border-t">
                <a
                  href={`/services/${service.id}`}
                  className="text-primary font-medium"
                >
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;