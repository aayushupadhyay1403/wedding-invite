import Hero from "./components/Hero";
import Invitation from "./components/Invitation";
import Rituals from "./components/Rituals";
import Saptapadi from "./components/Saptapadi";
import Muhurat from "./components/Muhurat";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import ProgressBar from "./components/ProgressBar";
import MusicPlayer from "./components/MusicPlayer";
import Welcome from "./components/Welcome";

export default function App() {
  return (
    <main className="relative bg-cream">
      <Welcome />
      <ProgressBar />
      <Hero />
      <Invitation />
      <Rituals />
      <Saptapadi />
      <Muhurat />
      <Footer />
      <ScrollTop />
      <MusicPlayer />
    </main>
  );
}
