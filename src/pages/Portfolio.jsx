import React from 'react';

const Navbar = React.lazy(() => import('../components/navbar/Navbar'));
const Footer = React.lazy(() => import('../components/footer/Footer'));
const HomeSection = React.lazy(() => import('../sections/home/Home'));
const AboutSection = React.lazy(() => import('../sections/about/About'));
const MobileAppsSection = React.lazy(() => import('../sections/mobile-apps/MobileApps'));
const GamesSection = React.lazy(() => import('../sections/games/Games'));
const WebAppsSection = React.lazy(() => import('../sections/web-apps/WebApps'));
const APIsSection = React.lazy(() => import('../sections/apis/APIs'));
const ContactSection = React.lazy(() => import('../sections/contact/Contact'));

export default function Portfolio() {
    return(<>
        <Navbar />
        <HomeSection />
        <AboutSection />
        <MobileAppsSection />
        <GamesSection />
        <WebAppsSection />
        <APIsSection />
        <ContactSection />
        <Footer />
    </>);
}