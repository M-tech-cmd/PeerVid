import Navbar from './components/Navbar';
import Home from './pages/Home';
import SoftBackdrop from './components/SoftBackdrop';
import Footer from './components/Footer';
import LenisScroll from './components/lenis';
import { Route, Routes } from 'react-router-dom';
import Genetator from './pages/Genetator';
import MyGeneration from './pages/MyGeneration';
import Community from './pages/Community';
import Plans from './pages/Plans';
import Loading from './pages/Loading';
import Result from './pages/Result';
import { Toaster } from 'react-hot-toast';

// NEW IMPORTS
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import TermsOfService from './pages/legal/TermsOfService';

function App() {
  return (
    <>
      <Toaster toastOptions={{ style: { background: '#333', color: "#fff" } }} />

      <SoftBackdrop />
      <LenisScroll />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<Genetator />} />
        <Route path="/my-generations" element={<MyGeneration />} />
        <Route path="/community" element={<Community />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/result/:projectId" element={<Result />} />

        {/* NEW LEGAL ROUTES */}
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;