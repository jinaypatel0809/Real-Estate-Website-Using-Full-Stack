import React from 'react';
import Hero from '../components/Home/Hero';
import FeaturedProperties from '../components/Home/FeaturedProperties';
import PropertyCategories from '../components/Home/PropertyCategories';
import AboutSection from '../components/Home/AboutSection';
import WhyChooseUs from '../components/Home/WhyChooseUs';
import PopularLocations from '../components/Home/PopularLocations';
import RecentlyAdded from '../components/Home/RecentlyAdded';
import OurServices from '../components/Home/OurServices';
import ExpertAgents from '../components/Home/ExpertAgents';
import NewsletterSection from '../components/Home/NewsletterSection';


const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedProperties />
      <PropertyCategories />
      <AboutSection />
      <WhyChooseUs />
      <PopularLocations />
      <RecentlyAdded />
      <OurServices />
      <ExpertAgents />
      <NewsletterSection />
      {/* Next sections (Featured Properties, Categories, Why Choose Us) ahiya avshe */}
    </div>
  );
};

export default Home;