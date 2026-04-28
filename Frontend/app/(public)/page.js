import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import HowItWorks from '@/components/home/HowItWorks';
import CampaignsPreview from '@/components/home/CampaignsPreview';
import ImpactSection from '@/components/home/ImpactSection';
import Testimonials from '@/components/home/Testimonials';
import DonateCtaSection from '@/components/home/DonateCtaSection';

export const metadata = {
  title: 'Green Trust Platform — Plant a Tree, Track Its Growth',
  description:
    'Donate to plant trees across India. Track your tree with GPS, photos, and real-time updates. Join 1,200+ donors making a difference.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <HowItWorks />
      <CampaignsPreview />
      <ImpactSection />
      <Testimonials />
      <DonateCtaSection />
    </>
  );
}
