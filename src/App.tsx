import { useState } from "react";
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
  PostJobModal,
  Services,
  Steps,
} from "./components";
import { useJobs } from "./hooks";

export function App() {
  const [installOpen, setInstallOpen] = useState(false);
  const [postJobOpen, setPostJobOpen] = useState(false);

  const { jobs, addJob } = useJobs();

  return (
    <>
      <Header />
      <InstallBanner onInstallClick={() => setInstallOpen(true)} />
      <main>
        <Hero />
        <Services />
        <Steps />
        <Jobs jobs={jobs} onPostJob={() => setPostJobOpen(true)} />
        <Audience />
        <Faq />
        <FinalCta onPostJob={() => setPostJobOpen(true)} />
      </main>
      <Footer />

      <InstallModal open={installOpen} onClose={() => setInstallOpen(false)} />
      <PostJobModal
        open={postJobOpen}
        onClose={() => setPostJobOpen(false)}
        onSubmit={addJob}
      />
    </>
  );
}
