import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import About from "./components/sections/About";
import Hero from "./components/sections/Hero";
import IntegrativePractices from "./components/sections/IntegrativePractices";
import Resources from "./components/sections/Resources";
import Services from "./components/sections/Services";
import TherapyImportance from "./components/sections/TherapyImportance";
import Welcome from "./components/sections/Welcome";
import NeuropsicologiaResumo from "./components/sections/NeuropsicologiaResumo";
import Novidades from "./components/sections/Novidades";
import Neuropsicologia from "./pages/Neuropsicologia";
import NovidadesPage from "./pages/NovidadesPage";
import NovidadePost from "./pages/NovidadePost"; // <-- NOVA IMPORTAÇÃO
import ScrollToTop from './components/ScrollToTop'; 

function App() {
  // ... (Seu psychologistData aqui) ...
  const psychologistData = {
    name: "Poliana Rangel Mattar",
    title: "Psicóloga, Neuropsicóloga, Neuropsicopedagoga e Práticas Integrativas",
    crp: "CRP 16ª/6821",
    phone: "(27) 99579-7867",
    email: "psipolianamattar@gmail.com",
    instagram: "@psipolimatt",
    heroPhoto: "https://i.postimg.cc/fMczDhfy/blogs-Ativo-1.png",
    welcomePhoto: "https://i.imgur.com/PsywgyW.jpeg",
    aboutPhoto: "https://i.postimg.cc/6pcLNmQZ/blogs-Ativo-3.png",
    logoUrl: "https://i.imgur.com/C3uUjIX.png",
    logoHorizontalUrl: "https://i.imgur.com/iP4slrQ.png",
    colors: {
      primary: "#A1A491",
      secondary: "#CEBABF",
      accent: "#A1A491",
    },
  };

  return (
    <Router>
      <ScrollToTop />
      <Navbar logoHorizontalUrl={psychologistData.logoHorizontalUrl} />
      <main>
        <Routes>
          {/* Página principal */}
          <Route path="/" element={
            <>
              <Hero name={psychologistData.name} title={psychologistData.title} crp={psychologistData.crp} phone={psychologistData.phone} photoUrl={psychologistData.heroPhoto} colors={psychologistData.colors} />
              <Welcome name={psychologistData.name} photoUrl={psychologistData.welcomePhoto} logoUrl={psychologistData.logoUrl} colors={psychologistData.colors} />
              <Services colors={psychologistData.colors} />
              <NeuropsicologiaResumo colors={psychologistData.colors} />
              <About photoUrl={psychologistData.aboutPhoto} colors={psychologistData.colors} />
              <IntegrativePractices colors={psychologistData.colors} />
              <TherapyImportance colors={psychologistData.colors} />
              <Resources colors={psychologistData.colors} />
              <Novidades colors={psychologistData.colors} />
            </>
          } />

          {/* Página de Neuropsicologia */}
          <Route path="/neuropsicologia" element={<Neuropsicologia colors={psychologistData.colors} />} />

          {/* Página de Novidades (Lista de Cards) */}
          <Route path="/novidades" element={<NovidadesPage colors={psychologistData.colors} />} />

          {/* Página Interna da Novidade (Post) */}
          <Route path="/novidades/:id" element={<NovidadePost colors={psychologistData.colors} />} />
          
        </Routes>
      </main>
      <Footer name={psychologistData.name} crp={psychologistData.crp} logoUrl={psychologistData.logoUrl} phone={psychologistData.phone} email={psychologistData.email} instagram={psychologistData.instagram} colors={psychologistData.colors} />
    </Router>
  );
}

export default App;