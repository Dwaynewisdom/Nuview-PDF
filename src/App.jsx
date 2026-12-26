import { Link } from 'react-router-dom'

const services = [
  {
    name: 'Merge PDF',
    image: 'https://cdn.jsdelivr.net/gh/Dwaynewisdom/Portfolio-New@18d69184f3c3c7c3b3ff233523205c9cd15df725/Images/merge.png',
    text: 'Combine multiple PDF documents into a single, perfectly ordered file in seconds.',
    id: 'organizing',
    link: '/merge',
  },
  {
    name: 'Image to PDF',
    image: 'https://cdn.jsdelivr.net/gh/Dwaynewisdom/Portfolio-New@18d69184f3c3c7c3b3ff233523205c9cd15df725/Images/png-file.png',
    text: 'Convert JPG, PNG, and other image formats into clean, professional PDF layouts.',
    id: 'organizing',
    link: '/Image',
  },
  {
    name: 'Watermark',
    image: 'https://cdn.jsdelivr.net/gh/Dwaynewisdom/Portfolio-New@18d69184f3c3c7c3b3ff233523205c9cd15df725/Images/stamp.png',
    text: 'Add custom text to protect, brand, and secure your files.',
    id: 'organizing',
    link: '/PdfWatermarker',
  },
  {
    name: 'Edit PDF',
    image: 'https://cdn.jsdelivr.net/gh/Dwaynewisdom/Portfolio-New@8ba4dfe353b3e5a8e349fa9fb4818e5c52af1e58/Images/edit-file.png',
    text: 'Edit existing PDF text, add new content, and save your changes instantly.',
    id: 'editing',
    link: '/editpdf',
  },
  {
    name: 'Document To Markdown',
    image: 'https://cdn.jsdelivr.net/gh/Dwaynewisdom/Portfolio-New@57e4a590cc2044cb32d9f12fb69352f7fdad9ab6/markdown.png',
    text: 'Allow AI to better understand your documents by turning them into easily readable Markdown.',
    id: 'edit',
    link: '/DoctoMD',
  },
]

function App() {
  return (
    <>
      <section className="m-5 flex justify-center" style={{ fontFamily: 'Poppins' }}>
        <div>
          <h2 className="font-bold text-[23px] text-center">
            All your essential PDF tools, right at your fingertips.
          </h2>
          <p className="text-center text-[19px]">
            Stop wrestling with restrictive document software. Enjoy completely free, unlimited access to elite tools built to modify, compress, convert, and secure your PDFs instantly. No complications, no hidden catch.
          </p>
        </div>
      </section>

      <section id="services" className="m-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((service) => (
            <article
              key={service.link}
              className="p-4 rounded-2xl border border-gray-200/10 bg-white/3 transition-transform transform hover:scale-105 duration-200 shadow-xl"
            >
              <Link to={service.link} className="block">
                <div className="w-24 h-12 flex items-center justify-center rounded-lg bg-white">
                  <img src={service.image} alt={service.name} className="w-12 h-12 p-1 object-contain" />
                </div>
                <div className="mt-2">
                  <h3 className="text-lg font-medium">{service.name}</h3>
                  <p className="text-sm">{service.text}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default App