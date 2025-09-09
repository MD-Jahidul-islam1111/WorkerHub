import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  // 15 dummy categories
  const categories = [
    // First 5
    { name: 'Plumber', img: 'https://img.icons8.com/fluency/96/plumbing.png' },
    { name: 'Teacher', img: 'https://img.icons8.com/fluency/96/teacher.png' },
    { name: 'Electrician', img: 'https://img.icons8.com/fluency/96/electricity.png' },
    { name: 'Maid', img: 'https://img.icons8.com/fluency/96/cleaning.png' },
    { name: 'Paperboy', img: 'https://img.icons8.com/fluency/96/newspaper.png' },
    // Next 5
    { name: 'Gardener', img: 'https://img.icons8.com/fluency/96/gardener.png' },
    { name: 'Cook', img: 'https://img.icons8.com/fluency/96/cooking.png' },
    { name: 'Driver', img: 'https://img.icons8.com/fluency/96/driver.png' },
    { name: 'Painter', img: 'https://img.icons8.com/fluency/96/painter.png' },
    { name: 'Carpenter', img: 'https://img.icons8.com/fluency/96/carpenter.png' },
    // Last 5
    { name: 'Mechanic', img: 'https://img.icons8.com/fluency/96/mechanic.png' },
    { name: 'Photographer', img: 'https://img.icons8.com/fluency/96/photographer.png' },
    { name: 'Tutor', img: 'https://img.icons8.com/fluency/96/tutor.png' },
    { name: 'Cleaner', img: 'https://img.icons8.com/fluency/96/cleaning-2.png' },
    { name: 'Security', img: 'https://img.icons8.com/fluency/96/security-guard.png' },
  ]

  return (
    <section className="text-center p-6">
      <h1 className="text-4xl font-extrabold">Find trusted local workers</h1>
      <p className="mt-3 text-gray-600">
        Plumbers, teachers, electricians, maids, paperboys and more.
      </p>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-3 justify-center">
        <button onClick={() => navigate('/categories')} className="px-6 py-3 rounded-2xl bg-black text-white">
          Browse Categories
        </button>
        <button onClick={() => navigate('/workers')} className="px-6 py-3 rounded-2xl border">
          See Workers
        </button>
      </div>

      {/* Category Cards */}
      <h2 className="text-2xl font-bold mt-10 mb-4">Popular Categories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 justify-items-center">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-4 w-40 hover:scale-105 transition-transform cursor-pointer"
            onClick={() => navigate(`/workers?category=${cat.name}`)}
          >
            <img src={cat.img} alt={cat.name} className="w-20 h-20 mx-auto mb-2" />
            <h3 className="text-lg font-semibold">{cat.name}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

