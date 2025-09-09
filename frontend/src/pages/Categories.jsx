import { useNavigate } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard.jsx'

export default function Categories() {
  const navigate = useNavigate()

  // 15 dummy categories without images
  const categories = [
    { name: 'Plumber', description: 'Fix pipes & leaks' },
    { name: 'Teacher', description: 'Private tutor & coaching' },
    { name: 'Electrician', description: 'Wiring & appliances' },
    { name: 'Maid', description: 'Housekeeping & cleaning' },
    { name: 'Paperboy', description: 'Newspaper delivery' },
    { name: 'Gardener', description: 'Gardening & landscaping' },
    { name: 'Cook', description: 'Home chef & catering' },
    { name: 'Driver', description: 'Car & bike transportation' },
    { name: 'Painter', description: 'Painting & decorating' },
    { name: 'Carpenter', description: 'Woodwork & furniture' },
    { name: 'Mechanic', description: 'Vehicle repair & maintenance' },
    { name: 'Photographer', description: 'Photos & events' },
    { name: 'Tutor', description: 'Academic lessons' },
    { name: 'Cleaner', description: 'Deep cleaning services' },
    { name: 'Security', description: 'Home & office security' },
  ]

  return (
    <section className="p-6 text-center">
      <h2 className="text-2xl font-bold mb-4">Categories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-stretch">
        {categories.map((c, index) => (
          <CategoryCard
            key={index}
            category={c}
            onClick={() => navigate(`/workers?category=${c.name}`)}
          />
        ))}
      </div>
    </section>
  )
}
