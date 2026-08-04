'use client';

import Navbar from '@/components/Navbar';
import WeMakeAdvertising from '@/components/WeMakeAdvertising';
import Marquee from '@/components/Marquee';
import Reviews from '@/components/Reviews';
// import AnAgencyBuiltForTheFuture from '@/components/AnAgencyBuiltForTheFuture';
import SuperInDeMarkt from '@/components/SuperInDeMarkt';
import WeAreAYoungFutureProofTeam from '@/components/WeAreAYoungFutureProofTeam';
import CallUsIfYouNeed from '@/components/CallUsIfYouNeed';
// import ProudToHaveWorkedWith from '@/components/ProudToHaveWorkedWith';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';

export default function Home() {
  return (
    <main className="">
      <Navbar />
      <WeMakeAdvertising />
      <Marquee />
      <Reviews />
      {/* <AnAgencyBuiltForTheFuture /> */}
      <SuperInDeMarkt />
      <WeAreAYoungFutureProofTeam />
      <CallUsIfYouNeed />
      {/* <ProudToHaveWorkedWith /> */}
      <Footer />
      <FloatingWhatsapp />
    </main>
  );
}
