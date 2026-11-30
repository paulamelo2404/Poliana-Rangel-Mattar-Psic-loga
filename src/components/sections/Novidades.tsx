import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

interface NovidadesProps {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

const Novidades = ({ colors }: NovidadesProps) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section 
      ref={ref} 
      className="py-12 md:py-20 overflow-hidden relative"
      style={{ backgroundColor: colors.primary }} // Fundo #A1A491
    >
      <div className="container px-4 mx-auto max-w-350 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          
          {/* Lado da Imagem (MUITO Maior no Desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-[65%] flex justify-center lg:justify-start"
          >
            <img 
              src="/capa-novidade.png" 
              alt="Novidades - Poliana Rangel Mattar" 
              className="w-full max-w-md sm:max-w-xl lg:max-w-full object-contain drop-shadow-2xl hover:scale-[1.02] transition-transform duration-500"
            />
          </motion.div>

          {/* Lado do Texto e Botão (Menor e na Direita no Desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full lg:w-[35%] flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <p className="text-sm md:text-base text-white/90 mb-6 max-w-sm mx-auto lg:mx-0 leading-relaxed">
              Acompanhe artigos, dicas de saúde mental e novidades da minha trajetória.
            </p>
            
            {/* Botão Piscando */}
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0px 0px 0px 0px rgba(74, 93, 63, 0.7)",
                  "0px 0px 0px 15px rgba(74, 93, 63, 0)",
                  "0px 0px 0px 0px rgba(74, 93, 63, 0)"
                ]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="rounded-full"
            >
              <Link 
                to="/novidades"
                className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg text-white transition-colors duration-300"
                style={{ backgroundColor: '#4A5D3F' }} // Verde escuro
              >
                Acompanhe as novidades
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Novidades;