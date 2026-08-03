'use client';

import Navbar from '@/components/Navbar';
import WeMakeAdvertising from '@/components/WeMakeAdvertising';
import Marquee from '@/components/Marquee';
import AnAgencyBuiltForTheFuture from '@/components/AnAgencyBuiltForTheFuture';
import SuperInDeMarkt from '@/components/SuperInDeMarkt';
import WeAreAYoungFutureProofTeam from '@/components/WeAreAYoungFutureProofTeam';
import CallUsIfYouNeed from '@/components/CallUsIfYouNeed';
import ProudToHaveWorkedWith from '@/components/ProudToHaveWorkedWith';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark overflow-x-hidden">
      <Navbar />
      <WeMakeAdvertising />
      <Marquee />
      <AnAgencyBuiltForTheFuture />
      <SuperInDeMarkt />
      <WeAreAYoungFutureProofTeam />
      <CallUsIfYouNeed />
      <ProudToHaveWorkedWith />
      <Footer />
    </main>
  );
}
