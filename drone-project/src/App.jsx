import {React,useState} from 'react'
import Navbar from './components/Navbar'
import Hero from "./components/Hero";
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Industries from './components/Industries';
import Academy from './components/Academy';
import Equipment from './components/Equipment';
import Footer from './components/Footer';

const App = () => {
  const [showContactModal, setShowContactModal] = useState(false);

  return (
    <div>
      <Navbar setShowContactModal={setShowContactModal} />
      <Hero/>
      <AboutUs/>
      <Services/>
      <Industries/>
      <Equipment/>
      <Academy/>
      <Footer showContactModal={showContactModal} setShowContactModal={setShowContactModal} />


    </div>
  )
}

export default App