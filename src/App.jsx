import "./index.css";
import Hero from "./components/hero"
import ThankYouSection from "./components/ThankYouSection"
import WeddingVideo from "./components/video"

function App() {
  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center">
      <Hero />
      
        <ThankYouSection />
      
        <WeddingVideo />
     
    </div>
  );
}

export default App;
