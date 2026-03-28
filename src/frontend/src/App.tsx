import { useCallback, useEffect, useState } from "react";
import AdminPage from "./components/AdminPage";
import BenefitsSection from "./components/BenefitsSection";
import FinalCTASection from "./components/FinalCTASection";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import LeadCaptureModal from "./components/LeadCaptureModal";
import Navbar from "./components/Navbar";
import ProblemSection from "./components/ProblemSection";
import ProgramSplitSection from "./components/ProgramSplitSection";
import SolutionSection from "./components/SolutionSection";
import UrgencySection from "./components/UrgencySection";
import WhyMaharaSection from "./components/WhyMaharaSection";

const isAdmin = window.location.pathname.startsWith("/admin");

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [modalDismissed, setModalDismissed] = useState(false);

  const triggerModal = useCallback(() => {
    if (sessionStorage.getItem("mahara_modal_shown")) return;
    setShowModal(true);
    sessionStorage.setItem("mahara_modal_shown", "1");
  }, []);

  useEffect(() => {
    if (isAdmin || modalDismissed) return;
    const timer = setTimeout(triggerModal, 5000);
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.5) {
        triggerModal();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [triggerModal, modalDismissed]);

  const handleModalClose = () => {
    setShowModal(false);
    setModalDismissed(true);
  };

  if (isAdmin) {
    return <AdminPage />;
  }

  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <BenefitsSection />
        <WhyMaharaSection />
        <ProgramSplitSection />
        <UrgencySection />
        <FinalCTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      {showModal && <LeadCaptureModal onClose={handleModalClose} />}
    </div>
  );
}
