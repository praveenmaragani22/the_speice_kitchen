import About from './components/About.jsx';
import Footer from './components/Footer.jsx';
import Gallery from './components/Gallery.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import MobileStickyBar from './components/MobileStickyBar.jsx';
import VisitUs from './components/VisitUs.jsx';

export default function App() {
  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <VisitUs />
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
