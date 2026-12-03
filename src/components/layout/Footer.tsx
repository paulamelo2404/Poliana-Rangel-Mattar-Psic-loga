import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

interface FooterProps {
  name: string;
  crp: string;
  logoUrl: string;
  phone?: string;
  email?: string;
  instagram?: string;
  colors?: {
    primary: string;
    secondary: string;
  };
}

const Footer = ({ 
  name, 
  phone = "(27) 99579-7867", 
  email = "psipolianamattar@gmail.com", 
  instagram = "@psipolimatt",
  colors = { primary: "#A1A491", secondary: "#CEBABF" }
}: FooterProps) => {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const location = useLocation();
  
  const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=Olá! Vi seu site e gostaria de mais informações.`;
  const instagramUrl = `https://instagram.com/${instagram.replace('@', '')}`;
  const emailUrl = `mailto:${email}`;

  const quickLinks = [
    { label: 'Início', href: '/' },
    { label: 'Boas-vindas', href: '/#welcome' },
    { label: 'Serviços', href: '/#services' },
    { label: 'Neuropsicologia', href: '/neuropsicologia' },
    { label: 'Sobre', href: '/#about' },
    { label: 'Práticas', href: '/#praticas' },
    { label: 'Importância', href: '/#importance' },
    { label: 'Cartilhas', href: '/#resources' },
    { label: 'Novidades', href: '/novidades', isNew: true }, 
  ];

  const handleFooterLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    if (href === '/novidades' || href === '/neuropsicologia') {
      navigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href.includes('#')) {
      const [path, sectionId] = href.split('#');
      if (location.pathname === '/' && path === '/') {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 200);
      }
      return;
    }

    if (href === '/') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 150);
      }
    }
  };

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: '#3f562b' }}>
      
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl" style={{ background: colors.primary }} />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full blur-3xl" style={{ background: colors.secondary }} />
      </div>

      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${colors.primary} 0%, ${colors.secondary} 50%, ${colors.primary} 100%)` }} />

      <div className="container px-4 sm:px-6 lg:px-8 py-10 md:py-16 relative z-10">
        
        {/* Grid ajustado para mobile: gap menor, colunas organizadas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-10 lg:gap-8">
          
          {/* Logo e Sobre */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center md:items-start h-full justify-start"
            >
              <div className="mb-5">
                <img src="https://i.imgur.com/iP4slrQ.png" alt={name} className="h-14 md:h-16 w-auto object-contain" />
              </div>
              <p className="text-gray-200 text-xs md:text-sm leading-relaxed max-w-sm text-center md:text-left mb-5 md:mb-6">
                Cuidando da saúde mental com acolhimento, ética e compromisso. 
                Atendimento online e presencial para pacientes no Brasil e no exterior.
              </p>
              <div className="flex gap-2 md:gap-3 justify-center md:justify-start mt-auto">
                <div className="bg-white/10 backdrop-blur-sm px-2 md:px-3 py-1 rounded-full border border-white/20">
                  <span className="text-[10px] md:text-xs text-white/80">CRP Ativo</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-2 md:px-3 py-1 rounded-full border border-white/20">
                  <span className="text-[10px] md:text-xs text-white/80">Vasta Experiência</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Rápidos - 2 colunas no mobile! */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center md:text-left flex flex-col items-center md:items-start h-full"
            >
              <h4 className="font-semibold text-sm md:text-base mb-3" style={{ color: colors.secondary }}>
                Links Rápidos
              </h4>
              
              {/* Grid de 2 colunas no mobile, 1 no desktop (para não espremer) */}
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-1 md:gap-y-1 w-full md:w-auto text-left">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      onClick={(e) => handleFooterLink(e, link.href)}
                      className="text-gray-300 hover:text-white transition-colors text-[11px] md:text-xs flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-gray-400 shrink-0"></span>
                      <span className="relative inline-flex items-center pr-3">
                        {link.label}
                        {link.isNew && (
                          <span className="absolute right-0 top-1/2 -translate-y-1/2 flex h-1 w-1">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1 w-1 bg-white"></span>
                          </span>
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contato */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center md:text-left flex flex-col items-center md:items-start h-full"
            >
              <h4 className="font-semibold text-sm md:text-base mb-3" style={{ color: colors.secondary }}>
                Contato
              </h4>
              
              <div className="space-y-2 md:space-y-3 flex flex-col items-center md:items-start w-full">
                {/* WhatsApp */}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 md:gap-3 text-white hover:text-green-400 transition-colors group">
                  <div className="w-6 h-6 md:w-7 md:h-7 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                    <svg className="w-3 h-3 md:w-3.5 md:h-3.5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771z"/>
                    </svg>
                  </div>
                  <span className="text-[11px] md:text-xs">{phone}</span>
                </a>

                {/* Email */}
                <a href={emailUrl} className="flex items-center gap-2 md:gap-3 text-white hover:text-white transition-colors group">
                  <div className="w-6 h-6 md:w-7 md:h-7 rounded-lg flex items-center justify-center group-hover:opacity-80 transition-colors" style={{ background: `${colors.primary}30` }}>
                    <svg className="w-3 h-3 md:w-3.5 md:h-3.5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-[11px] md:text-xs">{email}</span>
                </a>

                {/* Instagram */}
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 md:gap-3 text-white hover:text-pink-400 transition-colors group">
                  <div className="w-6 h-6 md:w-7 md:h-7 bg-pink-500/20 rounded-lg flex items-center justify-center group-hover:bg-pink-500/30 transition-colors">
                    <svg className="w-3 h-3 md:w-3.5 md:h-3.5 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                    </svg>
                  </div>
                  <span className="text-[11px] md:text-xs">{instagram}</span>
                </a>
              </div>

              {/* Botão WhatsApp direto */}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all hover:scale-105 text-xs font-medium shadow-md">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771z"/>
                </svg>
                Falar no WhatsApp
              </a>
            </motion.div>
          </div>
        </div>

        <div className="border-t border-white/10 my-6"></div>

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs text-white gap-2 md:gap-0">
          <p>© {currentYear} {name}. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por <a href="mailto:paulamelo2404@gmail.com" className="text-white hover:text-white transition-colors">paulamelo2404@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;