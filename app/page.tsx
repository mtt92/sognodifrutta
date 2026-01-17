'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Leaf, MapPin, Heart, Instagram, Clock, Phone, Mail, X } from 'lucide-react';

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Navbar Sticky con Glassmorphism */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm ${
          isScrolled
            ? 'py-3'
            : 'py-5'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-playfair font-bold text-2xl lg:text-3xl text-green-700"
            >
              Sogno di Frutta
            </motion.h1>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#bottega" className="text-stone-900 hover:text-green-700 transition-colors font-semibold">
                La Bottega
              </a>
              <a href="#prodotti" className="text-stone-900 hover:text-green-700 transition-colors font-semibold">
                Prodotti
              </a>
              <a href="#dove-siamo" className="text-stone-900 hover:text-green-700 transition-colors font-semibold">
                Dove Siamo
              </a>
              <a
                href="https://wa.me/393477911923?text=Ciao!%20Vorrei%20ordinare..."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-700 text-white px-6 py-2.5 rounded-full hover:bg-green-800 transition-all hover:shadow-lg font-medium"
              >
                Ordina su WhatsApp
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-green-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section con Parallax */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden grain-texture">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2940&auto=format&fit=crop"
            alt="Banco frutta colorato"
            fill
            className="object-cover brightness-90"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-stone-900/20 to-stone-50"></div>
        </motion.div>

        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-playfair font-black text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight text-balance drop-shadow-2xl">
              La freschezza ha un nuovo indirizzo nel cuore dei Caruggi
            </h2>
            <p className="text-xl md:text-2xl text-stone-100 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
              Frutta e verdura selezionata, sapori di stagione e la gentilezza di una volta
            </p>
            <a
              href="#dove-siamo"
              className="inline-block bg-orange-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-orange-600 transition-all hover:shadow-2xl hover:scale-105"
            >
              Vienici a trovare
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Sezione Valori */}
      <section id="bottega" className="py-24 lg:py-32 bg-stone-50 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-playfair font-bold text-4xl lg:text-5xl text-center mb-4 text-stone-900"
          >
            I nostri valori
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center text-stone-600 text-lg mb-16 max-w-2xl mx-auto"
          >
            Quello che ci rende speciali nel cuore di Genova
          </motion.p>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: Leaf,
                title: 'Solo di Stagione',
                description: 'Niente fragole a dicembre. Rispettiamo i ritmi della natura e portiamo sul banco solo quello che è nel suo momento migliore.',
                delay: 0.2,
              },
              {
                icon: MapPin,
                title: 'Nel Sestiere del Molo',
                description: 'La tua spesa di qualità sotto casa, in Via di Scurreria. Nel cuore dei Caruggi, dove Genova vive da sempre.',
                delay: 0.3,
              },
              {
                icon: Heart,
                title: 'Servizio col Sorriso',
                description: 'Non siamo un supermercato. Qui ti consigliamo il meglio, ti raccontiamo la provenienza e ti regaliamo una chiacchiera.',
                delay: 0.4,
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: value.delay }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 group hover:border-green-700"
              >
                <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-700 transition-colors">
                  <value.icon className="w-8 h-8 text-green-700 group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-playfair font-bold text-2xl mb-4 text-stone-800">
                  {value.title}
                </h4>
                <p className="text-stone-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Prodotti - Bento Grid */}
      <section id="prodotti" className="py-24 lg:py-32 bg-stone-100 grain-texture relative">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-playfair font-bold text-4xl lg:text-5xl text-center mb-4 text-stone-900"
          >
            I colori del nostro banco
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center text-stone-600 text-lg mb-16"
          >
            Freschezza che si vede, qualità che si assapora
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {[
              { src: 'photo-1464454709131-ffd692591ee5', label: 'Frutta Fresca', span: 'md:col-span-2 md:row-span-2' },
              { src: 'photo-1518843875459-f738682238a6', label: 'Verdura Bio' },
              { src: 'photo-1619566636858-adf3ef46400b', label: 'Agrumi' },
              { src: 'photo-1587735243615-c03f25aaff15', label: 'Frutta Esotica' },
              { src: 'photo-1610348725531-843dff563e2c', label: 'Cesti Regalo' },
              { src: 'photo-1542838132-92c53300491e', label: 'Frutta di Stagione', span: 'md:col-span-2' },
              { src: 'photo-1607623814075-e51df1bdc82f', label: 'Verdura Fresca' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${item.span || ''} h-64 md:h-80`}
              >
                <Image
                  src={`https://images.unsplash.com/${item.src}?q=80&w=800&auto=format&fit=crop`}
                  alt={item.label}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent"></div>
                <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
                  {item.label}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white font-medium">Scopri di più</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info & Location */}
      <section id="dove-siamo" className="py-24 lg:py-32 bg-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-playfair font-bold text-4xl lg:text-5xl mb-6">
                Vieni a trovarci
              </h3>
              <p className="text-stone-300 text-lg mb-8 leading-relaxed">
                Ti aspettiamo nel cuore del centro storico, dove tradizione e freschezza si incontrano ogni giorno.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-700 p-3 rounded-xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Indirizzo</h4>
                    <p className="text-stone-300">Via di Scurreria, 28r<br />16123 Genova, Italia</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-700 p-3 rounded-xl">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Orari</h4>
                    <p className="text-stone-300">
                      Lun - Sab: 08:30–13:00 / 15:30–19:30<br />
                      Domenica: Chiuso
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-700 p-3 rounded-xl">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Contatti</h4>
                    <p className="text-stone-300">+39 347 791 1923</p>
                    <a href="mailto:info@sognodifrutta.it" className="text-stone-300 hover:text-orange-500 transition-colors">
                      info@sognodifrutta.it
                    </a>
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="https://instagram.com/sogno_di_frutta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-orange-500 transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                    <span className="font-medium">@sogno_di_frutta</span>
                  </a>
                </div>
              </div>

              <button
                onClick={() => setShowModal(true)}
                className="mt-8 bg-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-600 transition-all hover:shadow-2xl"
              >
                Richiedi Informazioni
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2800.0!2d8.933333!3d44.4075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI0JzI3LjAiTiA4wrA1NicwMC4wIkU!5e0!3m2!1sit!2sit!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mappa Sogno di Frutta"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-playfair font-bold text-2xl text-white mb-2">Sogno di Frutta</h3>
              <p className="text-sm">La freschezza nel cuore di Genova</p>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Termini e Condizioni</a>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-8 pt-8 text-center text-sm">
            <p>© {new Date().getFullYear()} Sogno di Frutta. Tutti i diritti riservati.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/393477911923?text=Ciao!%20Vorrei%20ordinare..."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 group"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="absolute right-full mr-3 bg-stone-900 text-white px-3 py-1.5 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Ordina su WhatsApp
        </span>
      </a>

      {/* Contact Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-lg w-full relative shadow-2xl"
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 text-stone-400 hover:text-stone-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <h4 className="font-playfair font-bold text-3xl mb-2 text-green-700">
              Contattaci
            </h4>
            <p className="text-stone-600 mb-6">
              Compila il form e ti risponderemo al più presto!
            </p>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Nome</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-green-700 focus:border-transparent outline-none transition-all"
                  placeholder="Il tuo nome"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Telefono</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-green-700 focus:border-transparent outline-none transition-all"
                  placeholder="+39 ..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-green-700 focus:border-transparent outline-none transition-all"
                  placeholder="tua@email.it"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Messaggio</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-green-700 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Come possiamo aiutarti?"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-800 transition-colors"
              >
                Invia Richiesta
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
