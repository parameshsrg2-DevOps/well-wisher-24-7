import React from 'react';
import { useParams, useRouteError } from 'react-router-dom';

interface ServiceDetailProps {
  params: { serviceId: string };
}

const serviceDetails: Record<string, {
  name: string;
  description: string;
  benefits: string[];
  process: string[];
  priceRange: string;
}> = {
  termites: {
    name: 'Termite Control',
    description: 'Protect your property from hidden termite damage with effective treatment solutions.',
    benefits: [
      'Long-lasting termite prevention',
      'Eco-friendly treatment methods',
      'Comprehensive property inspection',
      'Post-treatment monitoring'
    ],
    process: [
      'Initial inspection and assessment',
      'Soil treatment with termiticide',
      'Wood treatment if needed',
      'Barrier creation',
      'Follow-up monitoring'
    ],
    priceRange: '₹4,500 - ₹15,000'
  },
  cockroaches: {
    name: 'Cockroach Control',
    description: 'Keep your kitchens and living spaces free from unwanted cockroach activity.',
    benefits: [
      'Complete cockroach elimination',
      'Sanitization recommendations',
      'Prevention of re-infestation',
      'Safe for pets and children'
    ],
    process: [
      'Inspection of hiding areas',
      'Gel bait application',
      'Residual spray treatment',
      'Follow-up treatment'
    ],
    priceRange: '₹1,299 - ₹3,500'
  },
  bedbugs: {
    name: 'Bed Bug Control',
    description: 'Get targeted bed bug treatments for cleaner and more comfortable spaces.',
    benefits: [
      'Heat and chemical treatments',
      'Guaranteed elimination',
      'Safe for families',
      'Detailed follow-up'
    ],
    process: [
      'Comprehensive inspection',
      'Heat treatment or chemical application',
      'Room preparation guidance',
      'Post-treatment cleaning'
    ],
    priceRange: '₹3,000 - ₹8,000'
  },
  mosquito: {
    name: 'Mosquito Control',
    description: 'Reduce mosquito activity and make your surroundings more comfortable.',
    benefits: [
      'Reduced mosquito breeding',
      'Disease prevention',
      'Eco-friendly methods',
      'Long-lasting results'
    ],
    process: [
      'Source identification and elimination',
      'Larvicide treatment',
      'Adult mosquito spraying',
      'Prevention recommendations'
    ],
    priceRange: '₹1,500 - ₹4,000'
  },
  rodent: {
    name: 'Rodent Control',
    description: 'Prevent rodent problems and protect your property from unwanted damage.',
    benefits: [
      'Humane trapping and removal',
      'Entry point sealing',
      'Sanitization services',
      'Ongoing monitoring'
    ],
    process: [
      'Property inspection',
      'Trapping and removal',
      'Sealing entry points',
      'Sanitization and follow-up'
    ],
    priceRange: '₹2,500 - ₹6,000'
  },
  ants: {
    name: 'Ant Control',
    description: 'Stop ant infestations and keep your space pest-free.',
    benefits: [
      'Effective ant elimination',
      'Colony treatment',
      'Prevention of return',
      'Safe for children'
    ],
    process: [
      'Inspection of ant trails',
      'Bait station placement',
      'Perimeter treatment',
      'Follow-up monitoring'
    ],
    priceRange: '₹1,299 - ₹3,000'
  },
  lizard: {
    name: 'Lizard Control',
    description: 'Keep unwanted lizards away with practical pest management solutions.',
    benefits: [
      'Safe removal methods',
      'Prevention of return',
      'Family-friendly treatments',
      'Quick results'
    ],
    process: [
      'Inspection of hiding spots',
      'Safe removal',
      'Entry point treatment',
      'Prevention advice'
    ],
    priceRange: '₹1,299 - ₹2,500'
  },
  termpiping: {
    name: 'Termite Piping System',
    description: 'Protect your building with a planned termite piping treatment system.',
    benefits: [
      'Long-term termite protection',
      'Structural safety',
      'Minimal disruption',
      'Warranty included'
    ],
    process: [
      'Installation of piping system',
      'Regular treatment circulation',
      'Monitoring and maintenance',
      'Annual inspection'
    ],
    priceRange: '₹15,000 - ₹30,000'
  },
  waterproofing: {
    name: 'Waterproofing Services',
    description: 'Protect your property from water damage and seepage.',
    benefits: [
      'Prevents water seepage',
      'Increases property value',
      'Long-lasting protection',
      'Eco-friendly materials'
    ],
    process: [
      'Surface preparation',
      'Waterproof coating application',
      'Curing and finishing',
      'Quality check'
    ],
    priceRange: '₹20,000 - ₹50,000'
  },
  painting: {
    name: 'Painting Services',
    description: 'Refresh and improve your property with professional painting solutions.',
    benefits: [
      'Premium quality finish',
        'Color consultation',
      'Interior and exterior options',
      'Quick turnaround'
    ],
    process: [
      'Surface preparation',
      'Primer application',
      'Paint coating',
      'Final inspection'
    ],
    priceRange: '₹15,000 - ₹40,000'
  }
};

function ServiceDetail() {
  const { serviceId } = useParams<ServiceDetailProps>();

  if (!serviceId || !serviceDetails[serviceId]) {
    const error = useRouteError();
    return error ? <p>{error.message}</p> : <p>Service not found</p>;
  }

  const details = serviceDetails[serviceId];

  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">
            {details.name}
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            {details.description}
          </p>

          <div className="mb-6">
            <h2 className="text-xl font-medium text-primary mb-4">Benefits</h2>
            <ul className="space-y-3 text-gray-700">
              {details.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-primary flex-shrink-0">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-medium text-primary mb-4">Treatment Process</h2>
            <ol className="list-decimal list-inside text-gray-700">
              {details.process.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="pt-6 border-t">
            <h2 className="text-xl font-medium text-primary mb-4">Pricing</h2>
            <p className="text-2xl font-bold text-primary">
              {details.priceRange}
            </p>
            <a
              href="/contact"
              className="mt-4 inline-block text-primary font-medium"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceDetail;