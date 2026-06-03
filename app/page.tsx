import content from '../content.json'

interface Service {
  title: string
  desc: string
  duration: string
  price: string
}

interface ContactInfo {
  email: string
  phone: string
  kakao: string
}

interface Content {
  businessName: string
  tagline: string
  about: string
  services: Service[]
  process: string[]
  contact: ContactInfo
}

const data = content as Content

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Nav */}
      <nav
        className="sticky top-0 z-50 shadow-sm"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-white font-bold text-lg">{data.businessName}</span>
          <a
            href="#contact"
            className="text-sm font-semibold px-4 py-2 rounded-full"
            style={{ backgroundColor: 'var(--color-accent)', color: '#1a1a1a' }}
          >
            문의하기
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="py-24 px-4 text-center text-white"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            {data.businessName}
          </h1>
          <p className="text-xl md:text-2xl mb-10 opacity-90">{data.tagline}</p>
          <a
            href="#services"
            className="inline-block px-8 py-4 rounded-full text-lg font-bold shadow-lg transition hover:opacity-90"
            style={{ backgroundColor: 'var(--color-accent)', color: '#1a1a1a' }}
          >
            서비스 살펴보기
          </a>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-4 bg-gray-50" id="about">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-3xl font-bold mb-6"
            style={{ color: 'var(--color-primary)' }}
          >
            소개
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {data.about}
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4" id="services">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-3xl font-bold text-center mb-12"
            style={{ color: 'var(--color-primary)' }}
          >
            서비스
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {data.services.map((svc, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-3 border border-gray-100 hover:shadow-lg transition"
              >
                <h3
                  className="text-xl font-bold"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {svc.title}
                </h3>
                <p className="text-gray-600 text-sm flex-1">{svc.desc}</p>
                <div className="flex gap-2 flex-wrap mt-2">
                  {svc.duration && (
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: 'var(--color-primary)',
                        color: '#fff',
                        opacity: 0.85,
                      }}
                    >
                      {svc.duration}
                    </span>
                  )}
                  {svc.price && (
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: 'var(--color-accent)',
                        color: '#1a1a1a',
                      }}
                    >
                      {svc.price}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 bg-gray-50" id="process">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-3xl font-bold text-center mb-12"
            style={{ color: 'var(--color-primary)' }}
          >
            진행 과정
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            {data.process.map((step, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg shadow"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                  >
                    {i + 1}
                  </div>
                  <span className="mt-2 text-sm font-semibold text-gray-700 text-center">
                    {step}
                  </span>
                </div>
                {i < data.process.length - 1 && (
                  <span
                    className="hidden md:block text-2xl font-bold"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-4" id="contact">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-3xl font-bold mb-8"
            style={{ color: 'var(--color-primary)' }}
          >
            문의하기
          </h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            {data.contact.email && (
              <a
                href={`mailto:${data.contact.email}`}
                className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold shadow hover:opacity-90 transition"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <span>✉</span> {data.contact.email}
              </a>
            )}
            {data.contact.phone && (
              <a
                href={`tel:${data.contact.phone}`}
                className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold shadow hover:opacity-90 transition"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: '#1a1a1a',
                }}
              >
                <span>☎</span> {data.contact.phone}
              </a>
            )}
            {data.contact.kakao && (
              <a
                href={`https://open.kakao.com/o/${data.contact.kakao}`}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-yellow-400 text-gray-900 font-semibold shadow hover:opacity-90 transition"
              >
                <span>💬</span> 카카오 상담
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-8 px-4 text-center text-white text-sm"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <p>© 2025 {data.businessName}. All rights reserved.</p>
        <p className="mt-1 opacity-70 text-xs">
          Made with 스마택트 바이브코딩 템플릿
        </p>
      </footer>
    </div>
  )
}
