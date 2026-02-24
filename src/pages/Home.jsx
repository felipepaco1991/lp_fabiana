import React from 'react';
import HeroSection from '@/components/landing/HeroSection';
import ProblemsSection from '@/components/landing/ProblemsSection';
import MethodSection from '@/components/landing/MethodSection';
import PhasesSection from '@/components/landing/PhasesSection';
import TestimonialSection from '@/components/landing/TestemonialSection';
import AudienceSection from '@/components/landing/AudienceSection';
import CTASection from '@/components/landing/CTASection';
import FooterSection from '@/components/landing/FooterSection';

export default function Home() {
  return (
    <div className="bg-[#0a1628] min-h-screen">
      <HeroSection />
      <ProblemsSection />
      <MethodSection />
      <PhasesSection />
      <TestimonialSection />
      <AudienceSection />
      <CTASection />
      <FooterSection />
    </div>
  );
}