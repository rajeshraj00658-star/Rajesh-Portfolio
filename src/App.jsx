import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AccountSummary from './components/AccountSummary'
import Capabilities from './components/Capabilities'
import ExperienceTimeline from './components/ExperienceTimeline'
import ResultsOverview from './components/ResultsOverview'
import PerformanceCaseStudies from './components/PerformanceCaseStudies'
import SocialMediaCaseStudies from './components/SocialMediaCaseStudies'
import Credentials from './components/Credentials'
import ContactCTA from './components/ContactCTA'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <AccountSummary />
        <Capabilities />
        <ResultsOverview />
        <PerformanceCaseStudies />
        <SocialMediaCaseStudies />
        <ExperienceTimeline />
        <Credentials />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
