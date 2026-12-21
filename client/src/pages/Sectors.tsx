import React from 'react';

interface Sector {
  id: string;
  name: string;
  description: string;
}

const sectors: Sector[] = [
  { id: 'residential', name: 'Residential', description: 'Homes and apartments' },
  { id: 'commercial', name: 'Commercial Buildings', description: 'Offices and workspaces' },
  { id: 'hospitals', name: 'Healthcare Centers', description: 'Hospitals and clinics' },
  { id: 'schools', name: 'Educational Institutions', description: 'Schools and colleges' },
  { id: 'hotels', name: 'Hotels and Resorts', description: 'Hospitality venues' },
  { id: 'restaurants', name: 'Restaurants and Cafes', description: 'Food establishments' },
  { id: 'warehouses', name: 'Warehouses', description: 'Storage facilities' },
  { id: 'factories', name: 'Manufacturing Units', description: 'Industrial units' },
  { id: 'coldstorage', name: 'Cold Storage', description: 'Temperature-controlled storage' },
  { id: 'shopping', name: 'Shopping Malls', description: 'Retail outlets' },
  { id: 'pharma', name: 'Pharmaceutical Plants', description: 'Chemical and pharma facilities' },
];

function Sectors() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-primary mb-12">
          Industries We Serve
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector) => (
            <div
              key={sector.id}
              className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-medium text-primary mb-3">
                {sector.name}
              </h3>
              <p className="text-gray-600 text-sm">
                {sector.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Sectors;