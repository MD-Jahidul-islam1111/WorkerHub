import { useState, useEffect } from 'react';

// Dummy workers (2 per category)
const dummyWorkers = [
  // Plumbers
  {
    id: 1,
    user: { name: 'Rahim Plumber' },
    category: { name: 'Plumber' },
    title: 'Expert Plumber',
    bio: '10+ years fixing leaks and installing pipes.',
    address: 'Mirpur, Dhaka',
    price: 800,
    priceUnit: 'job',
    experienceYears: 10,
  },
  {
    id: 2,
    user: { name: 'Karim Plumber' },
    category: { name: 'Plumber' },
    title: 'Quick Fix Plumbing',
    bio: 'Affordable and fast service.',
    address: 'Uttara, Dhaka',
    price: 500,
    priceUnit: 'hour',
    experienceYears: 7,
  },

  // Electricians
  {
    id: 3,
    user: { name: 'Salman Electrician' },
    category: { name: 'Electrician' },
    title: 'Home Wiring Expert',
    bio: 'Safe and fast wiring solutions.',
    address: 'Mirpur, Dhaka',
    price: 450,
    priceUnit: 'hour',
    experienceYears: 6,
  },
  {
    id: 4,
    user: { name: 'Rafi Electrician' },
    category: { name: 'Electrician' },
    title: 'Appliance Specialist',
    bio: 'Repair all home appliances.',
    address: 'Dhanmondi, Dhaka',
    price: 400,
    priceUnit: 'hour',
    experienceYears: 5,
  },

  // Teachers
  {
    id: 5,
    user: { name: 'Alice Teacher' },
    category: { name: 'Teacher' },
    title: 'Math Tutor',
    bio: '10+ years teaching math.',
    address: 'Dhanmondi, Dhaka',
    price: 300,
    priceUnit: 'hour',
    experienceYears: 10,
  },
  {
    id: 6,
    user: { name: 'Karim Teacher' },
    category: { name: 'Teacher' },
    title: 'English Tutor',
    bio: 'Grammar, writing, and speaking practice.',
    address: 'Mirpur, Dhaka',
    price: 250,
    priceUnit: 'hour',
    experienceYears: 7,
  },

  // Maids
  {
    id: 7,
    user: { name: 'Nazia Maid' },
    category: { name: 'Maid' },
    title: 'Housekeeping Expert',
    bio: 'Clean and organize your home efficiently.',
    address: 'Banani, Dhaka',
    price: 400,
    priceUnit: 'day',
    experienceYears: 8,
  },
  {
    id: 8,
    user: { name: 'Sumi Maid' },
    category: { name: 'Maid' },
    title: 'Professional Cleaning',
    bio: 'Reliable and thorough housekeeping services.',
    address: 'Gulshan, Dhaka',
    price: 350,
    priceUnit: 'day',
    experienceYears: 6,
  },

  // Paperboys
  {
    id: 9,
    user: { name: 'Jamal Paperboy' },
    category: { name: 'Paperboy' },
    title: 'Morning Delivery',
    bio: 'On-time newspaper delivery every morning.',
    address: 'Uttara, Dhaka',
    price: 100,
    priceUnit: 'day',
    experienceYears: 2,
  },
  {
    id: 10,
    user: { name: 'Rahim Paperboy' },
    category: { name: 'Paperboy' },
    title: 'Evening Delivery',
    bio: 'Reliable newspaper delivery services.',
    address: 'Mirpur, Dhaka',
    price: 120,
    priceUnit: 'day',
    experienceYears: 3,
  },
];

export default function Workers() {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [workers, setWorkers] = useState(dummyWorkers);

  // Filter workers based on search or category
  useEffect(() => {
    const q = query.toLowerCase();
    const filtered = dummyWorkers.filter(
      (w) =>
        (!categoryFilter || w.category.name === categoryFilter) &&
        (w.user.name.toLowerCase().includes(q) ||
          w.category.name.toLowerCase().includes(q) ||
          w.address.toLowerCase().includes(q))
    );
    setWorkers(filtered);
  }, [query, categoryFilter]);

  return (
    <section className="p-4">
      <h2 className="text-2xl font-bold mb-4">Workers</h2>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Search by name, category, or address"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border rounded-xl px-3 py-2 flex-1"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border rounded-xl px-3 py-2"
        >
          <option value="">All Categories</option>
          <option value="Plumber">Plumber</option>
          <option value="Electrician">Electrician</option>
          <option value="Teacher">Teacher</option>
          <option value="Maid">Maid</option>
          <option value="Paperboy">Paperboy</option>
        </select>
      </div>

      {/* Worker cards */}
      {workers.length === 0 ? (
        <div className="text-gray-600">No workers found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {workers.map((w) => (
            <div key={w.id} className="border p-4 rounded-xl shadow">
              <h3 className="font-bold">{w.user.name}</h3>
              <div className="text-gray-600">{w.category.name}</div>
              <div className="mt-2">{w.title}</div>
              <div className="mt-1 text-gray-700">{w.bio}</div>
              <div className="mt-2 text-sm">Address: {w.address}</div>
              <div className="mt-2 font-semibold">
                ৳ {w.price} / {w.priceUnit}
              </div>
              <div className="mt-2 text-sm">
                Experience: {w.experienceYears} years
              </div>
              <button className="mt-3 px-4 py-2 bg-black text-white rounded-xl">
                Contact
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
