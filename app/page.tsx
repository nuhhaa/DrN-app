import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-gray-300 shadow-md">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Image
            src="/images/logo.svg"
            alt="Klinika Nurković"
            width={150}
            height={50}
            className="h-12 w-auto"
          />
          <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
            <li><a href="#services" className="hover:text-blue-900 transition">Usluge</a></li>
            <li><a href="#about" className="hover:text-blue-900 transition">O nama</a></li>
            <li><a href="#" className="hover:text-blue-900 transition">Blog</a></li>
          </ul>
           <a
            href="https://calendly.com/rnuhambasicimran"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-400 transition font-poppins font-semibold shadow-md hover:scale-105"
          >
            Zakaži termin
          </a>
        </nav>
      </header>

      {/* Hero Section with Stats */}
      <section id="hero" className="relative py-16 md:py-24 bg-cover bg-center" style={{backgroundImage: "url('/images/background.jpg')"}}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-semibold text-white mb-4 font-playfair">
              VODEĆI CENTAR ZA REGENERACIJU I MODERNU DIJAGNOSTIKU
            </h1>
            <p className="text-xl text-gray-100 font-poppins font-light">Specijalizirani centar za fizikalnu medicinu i regeneraciju</p>
          </div>
        </div>
      </section>

      <section id="highlights" className="py-12 bg-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl border border-slate-200 text-center shadow-sm">
              <div className="text-4xl font-semibold text-blue-900 mb-2">10+</div>
              <div className="text-lg text-gray-700 mb-1">Godina iskustva</div>
              <p className="text-sm text-gray-500">Stručnog iskustva u zdravstvenom sektoru</p>
            </div>
            <div className="p-8 rounded-3xl border border-slate-200 text-center shadow-sm">
              <div className="text-4xl font-semibold text-blue-900 mb-2">8000+</div>
              <div className="text-lg text-gray-700 mb-1">Zadovoljnih pacijenata</div>
              <p className="text-sm text-gray-500">Pacijentima je poklonilo poverenje</p>
            </div>
            <div className="p-8 rounded-3xl border border-slate-200 text-center shadow-sm">
              <div className="text-4xl font-semibold text-blue-900 mb-2">#1</div>
              <div className="text-lg text-gray-700 mb-1">U regionu</div>
              <p className="text-sm text-gray-500">Vodeći centar u regionu</p>
            </div>
          </div>
        </div>
      </section>
      <section id="doctor" className="py-16 md:py-24 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 w-90 rounded-lg overflow-hidden order-2 md:order-1">
              <Image
                src="/images/doktor.jpeg"
                alt="Dr. Jasmin Nurković"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-semibold text-gray-900 mb-2 font-playfair">dr. Jasmin Nurković</h3>
              <p className="text-lg text-blue-900 font-semibold mb-6">Primarijus, dr. med. sc. | Specijalista fizikalne medicine i rehabilitacije</p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Osnivač Medicinskog centra Nurković (2020.), prvi Sandžacki istraživač sa 1.257+ citata na Google Scholaru.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Više od 10 godina posvećen regeneraciji zglobova, hrskavice i nerava pomoću matičnih ćelija i vrhunske opreme. 
                Privlači pacijente iz cele Srbije zahvaljujući individualnom pristupu, mladom timu i rezultatima koji nadmašuju Beograd.
              </p>
              <blockquote className="text-lg text-gray-600 italic border-l-4 border-blue-900 pl-4 py-4 bg-blue-50">
                &ldquo;Samo dobar čovek može biti dobar lekar.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-12 text-center font-playfair">Naše usluge</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center">
              <div className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Image src="/images/square-activity.svg" alt="Dijagnostika" width={64} height={64} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Dijagnostika</h3>
              <p className="text-gray-600">Rendgen, ultrazvuk, magnetna rezonanca i napredne dijagnostičke procedure</p>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center">
              <div className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Image src="/images/person-standing.svg" alt="Fizikalna medicina" width={64} height={64} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Fizikalna medicina</h3>
              <p className="text-gray-600">Fizikalna medicina i rehabilitacija za sve vrste povrada i bolesti</p>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center">
              <div className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Image src="/images/refresh-cw.svg" alt="Regenerativna medicina" width={64} height={64} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Regenerativna medicina</h3>
              <p className="text-gray-600">Regeneracija hrskavice, tretmani matičnim ćelijama, obnova zglobova</p>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition text-center">
              <div className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Image src="/images/heart-pulse.svg" alt="Elektromagnetna terapija" width={64} height={64} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Elektromagnetna terapija</h3>
              <p className="text-gray-600">Holistički pristup terapiji sa prevencijom i modernom tehnologijom</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-12 text-center font-playfair">O nama</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 w-full rounded-lg overflow-hidden">
              <Image
                src="/images/ordinacija.jpeg"
                alt="Ordinacija"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-2xl font-medium text-gray-900 mb-4 font-poppins">Medicinski centar Nurković</h3>
              <p className="text-gray-700 mb-4 leading-relaxed font-inter">
                Osnovan 2020. godine, naš centar je posvećen rehabilitaciji, regeneraciji i modernoj dijagnostici. 
                Privlačimo pacijente iz cele Srbije zahvaljujući individualnom pristupu, mladom timu i rezultatima koji nadmašuju prosek.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Naš pristup kombinuje tradicionalnu fizikalnu medicinu sa najsavremenijom tehnologijom regeneracije, 
                uključujući tretmane sa matičnim ćelijama, elektromagnetnu terapiju i personalizovane programe rehabilitacije.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-12 text-center font-playfair">Šta kažu naši pacijenti</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  &ldquo;Nakon operacije kolena, mislio sam da više neću hodati bez bolova. Zahvaljujući tretmanima u Klinici Nurković, sada se krećem bez problema i vraćam se normalnom životu.&rdquo;
                </p>
                <p className="font-semibold text-gray-900">— M., Novi Pazar</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognitions Section */}
      <section id="recognitions" className="py-16 md:py-24 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-12 text-center font-playfair">Priznanja i saradnje</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-8 rounded-lg text-center">
              <div className="flex items-center justify-center mb-4">
                <Image src="/images/medal-svgrepo-com.svg" alt="Medalja" width={64} height={64} />
              </div>
              <p className="text-lg font-semibold text-gray-900">Saradnik Kliničkog centra Niš</p>
            </div>
            <div className="bg-blue-50 p-8 rounded-lg text-center">
              <div className="flex items-center justify-center mb-4">
                <Image src="/images/medal-svgrepo-com.svg" alt="Medalja" width={64} height={64} />
              </div>
              <p className="text-lg font-semibold text-gray-900">Učesnik evropske konferencije o regeneraciji, Beč 2023</p>
            </div>
            <div className="bg-blue-50 p-8 rounded-lg text-center">
              <div className="flex items-center justify-center mb-4">
                <Image src="/images/medal-svgrepo-com.svg" alt="Medalja" width={64} height={64} />
              </div>
              <p className="text-lg font-semibold text-gray-900">Preporučeno od strane ZZO Republike Srbije</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 md:py-24 bg-slate-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 font-playfair">Zakažite pregled već danas</h2>
          <p className="text-xl mb-8 opacity-90">Pozovite nas, pošaljite poruku ili posetite našu kliniku</p>
           <a
            href="https://calendly.com/rnuhambasicimran"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-blue-900 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
          >
            Zakaži termin
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4 font-playfair">Klinika Nurković</h3>
              <p className="text-sm">Centar za regeneraciju</p>
              <p className="text-sm">Vaše zdravlje je naš prioritet</p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-bold mb-4">Linkovi</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-white transition">O nama</a></li>
                <li><a href="#services" className="hover:text-white transition">Usluge</a></li>
                <li><a href="#testimonials" className="hover:text-white transition">Iskustva pacijenata</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-4">Kontakt</h4>
              <p className="text-sm mb-2">📞 +381 69 1174755</p>
              <p className="text-sm mb-4">📍 Slava Raškovića 58, Novi Pazar 36300</p>
              <div className="space-y-2">
                <p className="text-sm"><strong>Radno vreme:</strong></p>
                <p className="text-sm">Pon - Pet: 08:00 - 20:00</p>
                <p className="text-sm">Sub: 09:00 - 14:00</p>
                <p className="text-sm">Ned: Zatvoreno</p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>© 2024 Klinika Nurkovic. Sva prava zadržana.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
