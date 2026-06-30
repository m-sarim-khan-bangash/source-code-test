import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SecurityBuildSection from "@/components/SecurityBuildSection";
import SecurityServices from "@/components/SecurityServices";
import StatsSection from "@/components/StatsSection";
import { features, heroData, security_stats, services, stats } from "@/data/data";
import React from "react";

export default function Home() {
  return (
    <div>
      <Header />
      <HeroSection heroData={heroData} />
      <StatsSection stats={stats} />
      <SecurityServices services={services} />
      <SecurityBuildSection stats={security_stats} features={features} />
    </div>
  );
}
