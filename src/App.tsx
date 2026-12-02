import { useState } from "react";
import {
  Audience,
  BidModal,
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
import { useJobs, useBids } from "./hooks";
import type { Job } from "./types";

export function App() {
  const [installOpen, setInstallOpen] = useState(false);
  const [postJobOpen, setPostJobOpen] = useState(false);
  const { jobs, addJob } = useJobs();
  const { bids, addBid } = useBids();
  const [bidJob, setBidJob] = useState<Job | null>(null);
  return (
    <>
      <Header />
      <InstallBanner onInstallClick={() => setInstallOpen(true)} />
      <main>
        <Hero />
        <Services />
        <Steps />
        <Jobs
          jobs={jobs}
          bids={bids}
          onPostJob={() => setPostJobOpen(true)}
          onBid={setBidJob}
        />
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
      <BidModal job={bidJob} onClose={() => setBidJob(null)} onSubmit={addBid} />
    </>
  );
}
