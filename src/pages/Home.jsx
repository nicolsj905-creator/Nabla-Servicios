import React from 'react';
import HeroSection from '@/components/HeroSection';
import StatsSection from '@/components/StatsSection';
import ValueProposition from '@/components/ValueProposition';
import ServicesPreview from '@/components/ServicesPreview';
import DifferentiatorSection from '@/components/DifferentiatorSection';
import TargetAudience from '@/components/TargetAudience';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ValueProposition />
      <ServicesPreview />
      <DifferentiatorSection />
      <TargetAudience />
      <CTASection />
    </>
  );
}
