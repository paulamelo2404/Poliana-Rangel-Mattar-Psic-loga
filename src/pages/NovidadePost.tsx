import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

interface NovidadePostProps {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

const mockPosts = [
  {
    id: "1",
    titulo: "Um marco na minha trajetória: Coautoria no livro 'TDAH na Escola'",
    data: "20 de Outubro, 2026",
    imagem: "/novidades/capa-livro.jpeg",
    imagemArtigo: "/novidades/capa-artigo.jpeg",
    conteudo: `
      <p class="mb-6 text-lg text-gray-700 leading-relaxed font-medium">
        Há momentos na nossa trajetória profissional que nos enchem de orgulho e nos lembram do porquê escolhemos essa caminhada. Recentemente, vivi um desses momentos: participei do <strong>Congresso Espectro 2026</strong>, em Foz do Iguaçu (PR), e tive a honra de lançar o livro <strong>"TDAH na Escola"</strong>, do qual sou coautora.
      </p>

      <p class="mb-6 text-gray-600 leading-relaxed">
        O livro, coordenado pelo Dr. Raphael Rangel e pela Prof. Patricia Bastos, nasce com um propósito claro: levar informação de qualidade, estratégias práticas e um olhar mais humano e inclusivo para o ambiente escolar. Falar sobre o Transtorno do Déficit de Atenção com Hiperatividade (TDAH) na escola é falar sobre acolhimento, adaptação e potencial.
      </p>

      <div class="my-12 flex flex-col items-center">
        <img src="/novidades/arte-oficial.jpeg" alt="Arte oficial do livro TDAH na Escola" class="w-full max-w-md rounded-2xl shadow-xl border border-gray-100" />
        <span class="text-xs text-gray-400 mt-3 uppercase tracking-wider">Arte oficial do lançamento</span>
      </div>

      <!-- BLOCO DE COMPRA DISCRETO -->
      <div class="my-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border-l-4 rounded-r-xl bg-[#F8F7F5] shadow-sm" style="border-color: #55753C;">
        <div class="text-center sm:text-left">
          <h3 class="text-base font-bold text-gray-800">Adquira o livro "TDAH na Escola"</h3>
          <p class="text-xs text-gray-500">À venda na Loja Oficial da Literare Books.</p>
        </div>
        <a 
          href="https://loja.literarebooks.com.br/nao-ficcao/tdah-na-escola?parceiro=14846" 
          target="_blank" 
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-300 hover:bg-[#3e572c] whitespace-nowrap"
          style="background-color: #55753C;"
        >
          Comprar
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>

      <h2 class="text-2xl font-bold mt-12 mb-6" style="color: #583E5C;">A importância de falar sobre TDAH nas escolas</h2>

      <p class="mb-6 text-gray-600 leading-relaxed">
        Durante o evento, pude reforçar uma pauta que defendo diariamente no meu consultório: a escola precisa ser um espaço de inclusão real. Muitas crianças com TDAH são rotuladas como "bagunceiras" ou "desatentas" simplesmente porque o ambiente não está preparado para acolher a forma como elas aprendem e processam o mundo.
      </p>

      <p class="mb-6 text-gray-600 leading-relaxed">
        O livro surge exatamente como uma ferramenta para professores, coordenadores e famílias. É um material que une a ciência à prática do dia a dia, trazendo estratégias que podem ser aplicadas em sala de aula para promover uma educação mais justa.
      </p>

      <blockquote class="border-l-4 pl-6 py-2 my-10 italic text-xl" style="border-color: #A1A491; color: #583E5C;">
        "Quando a escola entende o TDAH, ela deixa de ver apenas o comportamento e passa a enxergar as necessidades reais daquela criança."
      </blockquote>

      <h2 class="text-2xl font-bold mt-12 mb-6" style="color: #583E5C;">Um encontro de grandes referências</h2>

      <p class="mb-6 text-gray-600 leading-relaxed">
        O Congresso Espectro é, sem dúvida, um dos maiores e mais importantes eventos sobre neurodiversidade do país. Estar lá, cercada por profissionais tão dedicados, foi uma injeção de energia e conhecimento.
      </p>

      <p class="mb-6 text-gray-600 leading-relaxed">
        Além de compartilhar o lançamento do livro, tive a alegria de reencontrar e trocar experiências com pessoas que são verdadeiras inspirações na causa do autismo e da inclusão. Registrei encontros especiais com a <strong>Dra. Jéssica Torres</strong> e com a <strong>Hosana Gonçalves</strong>.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
        <div class="flex flex-col">
          <img src="/novidades/dra-jessica.jpeg" alt="Com a Dra. Jéssica Torres" class="w-full rounded-2xl shadow-lg aspect-[4/5] object-cover" />
          <span class="text-xs text-center text-gray-400 mt-2 uppercase tracking-wider">Com a Dra. Jéssica Torres</span>
        </div>
        <div class="flex flex-col">
          <img src="/novidades/hosana.jpeg" alt="Com Hosana Gonçalves" class="w-full rounded-2xl shadow-lg aspect-[4/5] object-cover" />
          <span class="text-xs text-center text-gray-400 mt-2 uppercase tracking-wider">Com Hosana Gonçalves</span>
        </div>
      </div>

      <div class="my-12 flex flex-col items-center">
        <img src="/novidades/congresso-1.jpeg" alt="Congresso Espectro 2026" class="w-full max-w-sm rounded-2xl shadow-xl border border-gray-100" />
        <span class="text-xs text-gray-400 mt-3 uppercase tracking-wider">#EuEstouPresente no Congresso Espectro 2026</span>
      </div>

      <h2 class="text-2xl font-bold mt-12 mb-6" style="color: #583E5C;">Gratidão e próximos passos</h2>

      <p class="mb-6 text-gray-600 leading-relaxed">
        Volto desse congresso com o coração transbordando e a certeza de que estamos no caminho certo. A troca de conhecimentos, o abraço dos colegas e a receptividade ao livro me motivam a continuar estudando e buscando o melhor para meus pacientes e suas famílias.
      </p>

      <div class="grid grid-cols-2 gap-4 my-10">
        <img src="/novidades/girassol.jpeg" alt="Inclusão e neurodiversidade" class="w-full rounded-2xl shadow-md object-cover aspect-square" />
        <img src="/novidades/quebra-cabeca.jpeg" alt="Neurodiversidade" class="w-full rounded-2xl shadow-md object-cover aspect-square" />
      </div>

      <p class="mb-6 text-gray-600 leading-relaxed">
        Esse é apenas mais um passo de uma longa e linda jornada. Sigo à disposição para conversarmos sobre TDAH, neurodiversidade e inclusão, seja no consultório, nas escolas ou nos eventos pelo Brasil.
      </p>
    `
  }
];

const NovidadePost = ({ colors }: NovidadePostProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const post = mockPosts.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white p-5">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">Novidade não encontrada.</h1>
        <button 
          onClick={() => navigate('/novidades')}
          className="px-6 py-2 rounded-full text-white font-semibold"
          style={{ backgroundColor: colors.primary }}
        >
          Voltar para Novidades
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      
      <div className="container mx-auto max-w-4xl px-5 pt-28">
        <button 
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-sm font-semibold uppercase tracking-wider text-gray-500 hover:text-gray-900 transition-colors mb-8"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar
        </button>
      </div>

      <section className="px-5">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-wider text-gray-400 uppercase block mb-3">
              {post.data}
            </span>
            <h1 
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8"
              style={{ color: '#583E5C' }}
            >
              {post.titulo}
            </h1>
          </motion.div>
        </div>
      </section>

      <motion.section 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="px-5 mb-12"
      >
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-2xl overflow-hidden aspect-video md:aspect-[21/9]">
            <img 
              src={post.imagemArtigo} 
              alt={post.titulo} 
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </motion.section>

      <section className="px-5">
        <div className="container mx-auto max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="prose prose-lg max-w-none text-gray-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.conteudo }}
          />

          <div className="mt-16 bg-[#F8F7F5] rounded-3xl p-8 md:p-12 text-center border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#583E5C' }}>
              Precisa de ajuda com TDAH ou avaliação neuropsicológica?
            </h3>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Estou à disposição para conversarmos e encontrarmos o melhor caminho para você ou sua família. Agende uma consulta pelo WhatsApp.
            </p>
            <a 
              href="https://wa.me/5527995797867?text=Olá! Vi seu site e gostaria de mais informações." 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-lg text-white transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              style={{ backgroundColor: '#25D366' }}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.087-.177.181-.076.355.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>
              </svg>
              Marcar uma consulta
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/novidades"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              style={{ 
                backgroundColor: 'transparent', 
                color: colors.primary,
                border: `2px solid ${colors.primary}`
              }}
            >
              Voltar para Novidades
            </Link>
            <Link 
              to="/"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              style={{ 
                backgroundColor: 'transparent', 
                color: colors.primary,
                border: `2px solid ${colors.primary}`
              }}
            >
              Página Inicial
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default NovidadePost;