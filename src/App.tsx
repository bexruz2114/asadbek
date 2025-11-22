import Hero from './components/Hero';
import MemberForm from './components/MemberForm';
import Skills from './components/Skills';
import MediaGallery from './components/MediaGallery';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100">
      <Hero />
      <MemberForm />
      <Skills />
      <MediaGallery />
      <Contact />
    </div>
  );
}

export default App;
