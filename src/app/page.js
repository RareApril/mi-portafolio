"use client";
import { useState, useCallback, useMemo } from "react";
import Image from "next/image";
import { FaLinkedin, FaTwitter, FaGithub, FaDiscord, FaTimes } from "react-icons/fa";

// tecnologías
const TechnologyCard = ({ tech }) => (
  <div className="flex flex-col items-center group cursor-pointer transform transition-all duration-300 hover:scale-110 hover:brightness-110">
    <div className="p-2 rounded-lg bg-gray-800/50 group-hover:bg-gray-700/50 transition-colors">
      <Image 
        src={tech.icon} 
        alt={`${tech.name} icon`} 
        width={40} 
        height={40} 
        className="object-contain" 
      />
    </div>
    <span className="text-gray-300 text-sm mt-2 opacity-80 group-hover:opacity-100 group-hover:text-emerald-400 transition-all">
      {tech.name}
    </span>
  </div>
);

// recomendaciones
const RecommendationCard = ({ item }) => (
  <div className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer transform transition-transform duration-300 hover:scale-[1.02]">
    <Image 
      src={item.imagen} 
      alt={item.nombre} 
      width={400} 
      height={300} 
      className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-500" 
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="absolute bottom-0 left-0 right-0 text-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
      <h4 className="font-semibold text-lg mb-1">{item.nombre}</h4>
      <p className="text-sm text-gray-200">{item.descripcion}</p>
    </div>
  </div>
);

// certificados
const CertificateCard = ({ cert, onClick }) => (
  <div 
    className="flex-none w-64 snap-center bg-gray-800/50 backdrop-blur rounded-lg shadow-lg p-4 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:bg-gray-700/50 border border-gray-700/50"
    onClick={() => onClick(cert)}
  >
    <div className="relative overflow-hidden rounded-lg">
      <Image 
        src={cert.imagen} 
        alt={cert.nombre} 
        width={240} 
        height={160} 
        className="rounded-lg object-cover w-full h-40 transition-transform duration-300 hover:scale-110" 
      />
    </div>
    <h4 className="mt-3 text-white font-semibold text-sm line-clamp-2">{cert.nombre}</h4>
    <p className="text-gray-400 text-xs mt-1">{cert.fecha}</p>
    <p className="text-emerald-400 text-xs mt-2 flex items-center gap-1 font-medium">
      Ver certificado →
    </p>
  </div>
);

const Modal = ({ isOpen, onClose, certificate }) => {
  if (!isOpen || !certificate) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="relative bg-gray-900 rounded-xl p-6 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto border border-gray-700">
        <button 
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold z-10 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-800 transition-colors"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          <FaTimes />
        </button>
        <div className="flex flex-col items-center">
          <Image 
            src={certificate.imagen} 
            alt={certificate.nombre} 
            width={800} 
            height={600} 
            className="rounded-lg object-contain max-h-[70vh]" 
          />
          <h4 className="mt-4 text-white font-semibold text-xl text-center">
            {certificate.nombre}
          </h4>
          <p className="text-gray-400 text-center mt-2">{certificate.fecha}</p>
        </div>
      </div>
    </div>
  );
};

// Div
const SectionDivider = ({ title }) => (
  <div className="w-full max-w-4xl mt-16 mb-8 flex items-center justify-center relative">
    <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent" />
    <span className="absolute px-6 text-gray-300 text-sm bg-[#020617] font-medium tracking-wide">
      {title}
    </span>
  </div>
);

export default function Home() {
  // Icons
  const tecnologias = useMemo(() => [
    { name: "PHP", icon: "/icons/php.svg" },
    { name: "TypeScript", icon: "/icons/typescript.svg" },
    { name: "Next.js", icon: "/icons/nextjs.svg" },
    { name: "React.js", icon: "/icons/reactjs.svg" },
    { name: "TailwindCSS", icon: "/icons/tailwind.svg" },
    { name: "MySQL", icon: "/icons/mysql.svg" },
    { name: "SQL Server", icon: "/icons/sql.svg" },
    { name: "Firebase", icon: "/icons/firebase.svg" },
    { name: "JavaScript", icon: "/icons/javascript.svg" },
    { name: "Laravel", icon: "/icons/laravel.svg" },
    { name: "HTML", icon: "/icons/html5.svg" },
    { name: "CSS3", icon: "/icons/css3.svg" },
  ], []);

  const recomendaciones = useMemo(() => [
    { 
      nombre: "One Piece", 
      imagen: "/onepiece.jpg", 
      descripcion: "Una gran tripulación que me enseñó a valorar a los que tengo a mi alrededor." 
    },
    { 
      nombre: "Queen of Tears", 
      imagen: "/QOT.jpg", 
      descripcion: "Una historia que a pesar de las adversidades y los problemas, los sentimientos son más poderosos." 
    },
  ], []);

  const certificados = useMemo(() => [
    { nombre: "Curso Udemy 1", fecha: "2024", imagen: "/certificados/udemy1.jpg" },
    { nombre: "Curso Udemy 2", fecha: "2024", imagen: "/certificados/udemy2.jpg" },
    { nombre: "Curso Udemy 3", fecha: "2025", imagen: "/certificados/udemy3.jpg" },
    { nombre: "Curso Universidad", fecha: "2023", imagen: "/certificados/uni1.jpg" },
  ], []);

  const socialLinks = useMemo(() => [
    { 
      href: "https://www.linkedin.com/in/sebastian-eduardo-martinez-2a1305334", 
      icon: FaLinkedin, 
      label: "LinkedIn" 
    },
    { 
      href: "https://twitter.com/@RareApril", 
      icon: FaTwitter, 
      label: "Twitter" 
    },
    { 
      href: "https://github.com/RareApril", 
      icon: FaGithub, 
      label: "GitHub" 
    },
    { 
      href: "https://discord.com/users/_rareapril", 
      icon: FaDiscord, 
      label: "Discord" 
    },
  ], []);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  const openModal = useCallback((cert) => {
    setSelectedCert(cert);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setSelectedCert(null);
    // Restaurar scroll
    document.body.style.overflow = 'unset';
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#020617] relative overflow-x-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-blue-900/10" />
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: `radial-gradient(circle 600px at 50% 200px, rgba(16,185,129,0.15), transparent),
                             radial-gradient(circle 400px at 20% 80%, rgba(59,130,246,0.1), transparent)` 
          }} 
        />
      </div>

      {/* 1*/}
      <main className="relative z-10 flex flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Portada */}
        <div className="w-full max-w-4xl mt-6">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <Image 
              src="/portada.jpg" 
              alt="Portada de Sebastian Martinez" 
              width={1200} 
              height={400} 
              className="w-full h-64 sm:h-80 object-cover" 
              priority 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </div>

        {/* PFP */}
        <div className="relative -mt-20 mb-6">
          <div className="relative">
            <Image 
              src="/perfil.jpg" 
              alt="Perfil de Sebastian Martinez" 
              width={160} 
              height={160} 
              className="rounded-full border-4 border-white shadow-2xl bg-white" 
            />
            <div className="absolute inset-0 rounded-full ring-4 ring-emerald-400/20" />
          </div>
        </div>

        {/* Info */}
        <div className="text-center text-white max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
            Sebastian Martinez
          </h1>
          <p className="mt-3 text-lg text-gray-300 font-medium">
            Desarrollador Web & Móvil
          </p>
          <p className="mt-2 text-sm text-gray-400 max-w-lg mx-auto">
            Still Learning.
          </p>

          {/* Redes */}
          <div className="mt-6 flex gap-4 justify-center">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a 
                key={label}
                href={href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group relative p-3 text-gray-400 hover:text-emerald-400 transition-all duration-300 transform hover:scale-110"
                aria-label={label}
              >
                <div className="absolute inset-0 rounded-lg bg-gray-800/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Icon className="relative text-xl" />
              </a>
            ))}
          </div>
        </div>

        {/* Tecnologías */}
        <SectionDivider title="Tecnologías" />
        
        <div className="w-full max-w-5xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {tecnologias.map((tech, index) => (
              <TechnologyCard key={`${tech.name}-${index}`} tech={tech} />
            ))}
          </div>
        </div>

        {/* Música y recomendaciones */}
        <SectionDivider title="Música & Recomendaciones" />

        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Spotify Playlists */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center text-white mb-6">
              Playlists
            </h3>
            <div className="space-y-4">
              <iframe 
                style={{ borderRadius: "12px" }} 
                src="https://open.spotify.com/embed/playlist/73wZXOrcv5HHt5A2CcWkDd?utm_source=generator" 
                width="100%" 
                height="352" 
                frameBorder="0" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
                className="shadow-lg"
              />
              <iframe 
                style={{ borderRadius: "12px" }} 
                src="https://open.spotify.com/embed/playlist/4fEMhkzbJTx383BJUekEym?utm_source=generator" 
                width="100%" 
                height="352" 
                frameBorder="0" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
                className="shadow-lg"
              />
            </div>
          </div>

          {/* Recomendaciones */}
          <div>
            <h3 className="text-2xl font-bold text-center text-white mb-6">
              Doramas & Anime
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {recomendaciones.map((item, index) => (
                <RecommendationCard key={`${item.nombre}-${index}`} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Div */}
        <SectionDivider title="Educación" />

    
        <div className="w-full max-w-6xl">
          <div className="overflow-x-auto flex gap-6 pb-4 snap-x snap-mandatory scrollbar-hide">
            {certificados.map((cert, index) => (
              <CertificateCard 
                key={`${cert.nombre}-${index}`} 
                cert={cert} 
                onClick={openModal} 
              />
            ))}
          </div>
        </div>

        <div className="w-full max-w-4xl mt-8 mb-16">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur rounded-xl shadow-xl p-6 border border-gray-700/50">
            <h4 className="text-white font-bold text-lg mb-3">Artículo Publicado</h4>
            <div className="space-y-3">
              <h5 className="text-emerald-400 font-semibold">
                Smart Irrigation System with IoT, Machine Learning, and Solar Power for Efficient Plant Care
              </h5>
              <p className="text-gray-300 text-sm leading-relaxed">
                Investigación sobre sistemas de riego inteligentes que combinan IoT, Machine Learning y energía solar 
                para un cuidado eficiente de plantas.
              </p>
              <a 
                href="https://www.ijournalse.org/index.php/ESJ/article/view/2976" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              >
                Ver artículo completo →
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Modal*/}
      <Modal 
        isOpen={modalOpen} 
        onClose={closeModal} 
        certificate={selectedCert} 
      />

      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}