import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

interface NovidadesPageProps {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

const mockNovidades = [
  {
    id: 1,
    titulo: "Um marco na minha trajetória: Coautoria no livro 'TDAH na Escola'",
    resumo: "Participar do Congresso Espectro 2026 e lançar o livro 'TDAH na Escola' foi um divisor de águas. Um encontro de ciência, atualização e grandes referências da neurodiversidade.",
    data: "20 de Outubro, 2026",
    imagem: "/novidades/capa-livro.jpeg", 
  }
];

const NovidadesPage = ({ colors }: NovidadesPageProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      
      {/* Botão de Voltar - Menor e Discreto */}
      <div className="container mx-auto max-w-5xl px-5 pt-28 md:pt-32">
        <button 
          onClick={() => navigate('/')}
          className="inline-flex items-center text-xs font-medium tracking-wider text-gray-400 hover:text-gray-600 transition-colors group"
        >
          <svg 
            className="w-3 h-3 mr-1.5 group-hover:-translate-x-1 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar para a página inicial
        </button>
      </div>

      {/* Header da Página */}
      <section className="pt-6 pb-16 md:pb-24 px-5">
        <div className="container mx-auto max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wide"
            style={{ color: '#583E5C' }}
          >
            Novidades
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-24 h-1 mt-6 origin-left"
            style={{ backgroundColor: colors.primary }}
          />
        </div>
      </section>

      {/* Grid de Cards */}
      <section className="pb-24 px-5">
        <div className="container mx-auto max-w-5xl">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockNovidades.map((post, index) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col bg-[#F8F7F5] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
              >
                {/* Imagem com Overlay Suave */}
                <div className="relative aspect-4/3 overflow-hidden">
                  <img 
                    src={post.imagem} 
                    alt={post.titulo} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Conteúdo (Data, Título e Botão) */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Data */}
                    <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-2 block">
                      {post.data}
                    </span>
                    {/* Título */}
                    <h2 
                      className="text-lg md:text-xl font-bold mb-3 line-clamp-2 leading-snug"
                      style={{ color: '#583E5C' }}
                    >
                      {post.titulo}
                    </h2>
                    {/* Resumo */}
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                      {post.resumo}
                    </p>
                  </div>
                  
                  {/* Botão "Saiba Mais" Moderno */}
                  <Link 
                    to={`/novidades/${post.id}`}
                    className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 group/btn mt-auto"
                    style={{ 
                      backgroundColor: `${colors.primary}20`, 
                      color: '#583E5C'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = colors.primary;
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = `${colors.primary}20`;
                      e.currentTarget.style.color = '#583E5C';
                    }}
                  >
                    Saiba mais
                    <span className="ml-2 group-hover/btn:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default NovidadesPage;