import { useState } from 'react';
import {
  Audience,
  Faq,
  FinalCta,
  Footer,
  Header,
  Hero,
  InstallBanner,
  InstallModal,
  Jobs,
  Services,
  Steps,
} from './components';

export function App() {
  const [installOpen, setInstallOpen] = useState(false);

  return (
    <>
      <Header />
      <InstallBanner onInstallClick={() => setInstallOpen(true)} />
      <main>
        <Hero />
        <Services />
        <Steps />
        <Jobs />
        <Audience />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <InstallModal open={installOpen} onClose={() => setInstallOpen(false)} />
    </>
  );
}
