import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="m-5 border-2 bg-orange-700 border-gray-300 shadow-lg shadow-black/20 rounded-2xl p-6 flex flex-row items-center justify-between gap-4">
      <div>
        <Link to="/" className="text-4xl font-bold text-white" style={{ fontFamily: 'Poppins' }}>
          NuView PDF
        </Link>
        <p className="text-lg text-white/90 mt-1">Your PDFs, through a NU lens.</p>
        <ul className="flex gap-3 ml-14 mt-2">
          <li className="w-7 h-7">
            <a href="https://nuview.it.com/" target="_blank" rel="noopener noreferrer">
              <img
                src="https://cdn.jsdelivr.net/gh/Dwaynewisdom/Portfolio-New@8ba4dfe353b3e5a8e349fa9fb4818e5c52af1e58/Images/logo.png"
                alt="NuView website"
              />
            </a>
          </li>
          <li className="w-7 h-7">
            <a href="https://www.instagram.com/nuview2026/?hl=en" target="_blank" rel="noopener noreferrer">
              <img
                src="https://cdn.jsdelivr.net/gh/Dwaynewisdom/Portfolio-New@d0da4c8807943da012923a3db35062b9f25efcc4/instagram.png"
                alt="NuView Instagram"
              />
            </a>
          </li>
          <li className="w-7 h-7">
            <a href="https://x.com/Nuview2026" target="_blank" rel="noopener noreferrer">
              <img
                src="https://cdn.jsdelivr.net/gh/Dwaynewisdom/Portfolio-New@d0da4c8807943da012923a3db35062b9f25efcc4/X.png"
                alt="NuView on X"
              />
            </a>
          </li>
        </ul>
      </div>

      <div className="flex flex-col">
        <Link
          to="/Loginandsign"
          className="inline-flex items-center justify-center px-6 py-3 bg-amber-600 text-white rounded-2xl font-semibold shadow transition-transform transform hover:scale-105 duration-200"
        >
          Login
        </Link>
      </div>
    </nav>
  )
}

export default Navbar