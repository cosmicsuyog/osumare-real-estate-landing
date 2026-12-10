import './App.css'
import cityscape from './assests/f996d0b61a1f447e69d2501a01940119aa42e5dd.png'
import masteryIllustration from './assests/cuate.png'
import heroHouse from './assests/Header image.png'
import automotiveSeoIcon from './assests/Group 117.png'
import ppcIcon from './assests/Group 117 (1).png'
import socialIcon from './assests/Group 117 (2).png'
import contentIcon from './assests/Group 117 (3).png'
import webDesignIcon from './assests/Group 117 (4).png'
import insightsIcon from './assests/Group 117 (5).png'
import solutionsIcon from './assests/Group 117 (6).png'
import videoMarketingIcon from './assests/Group 117 (7).png'
import osumareLogo from './assests/Osumare Logo-01 (2) 4.png'
import insightIllustration from './assests/rafiki.png'
import conversionIllustrationSprite from './assests/Real Estate.png'
import ctaOptimizationIcon from './assests/icon9.png'
import landingPageIcon from './assests/icon (4).png'
import socialProofIcon from './assests/icon (5).png'
import mobileExperienceIcon from './assests/icon (6).png'

const services = [
  {
    title: 'Automotive SEO',
    description:
      'Drive Your Success with Automotive SEO: Ignite Online Visibility and Outrace the Competition. Accelerate Your Business Growth Today',
    icon: automotiveSeoIcon,
  },
  {
    title: 'PPC Precision',
    description:
      'Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.',
    icon: ppcIcon,
  },
  {
    title: 'Social Acceleration',
    description:
      'Engage and influence your audience across social media platforms, amplifying your brand’s presence and connection.',
    icon: socialIcon,
  },
  {
    title: 'Content Excellence',
    description:
      'Craft compelling, automotive-specific content that resonates with enthusiasts and drives engagement.',
    icon: contentIcon,
  },
  {
    title: 'Web Design',
    description:
      'Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.',
    icon: webDesignIcon,
  },
  {
    title: 'Data-Driven Insights',
    description:
      'Leverage data to refine your strategies, making informed decisions that drive revenue growth.',
    icon: insightsIcon,
  },
  {
    title: 'End-to-End Solutions',
    description:
      'From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.',
    icon: solutionsIcon,
  },
  {
    title: 'Video marketing',
    description:
      'Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.',
    icon: videoMarketingIcon,
  },
]

const insights = [
  {
    title: 'Market Trends Analysis',
    description: 'Predictive insights to guide real estate strategies.',
    icon: insightsIcon,
  },
  {
    title: 'Targeted Buyer Persona',
    description: 'Understand and connect with your ideal property buyers.',
    icon: ppcIcon,
  },
  {
    title: 'Competitor Insights',
    description: 'Stand out in the property market with informed strategies.',
    icon: solutionsIcon,
  },
  {
    title: 'Visual Content Appeal',
    description:
      'Captivate buyers with appealing visuals and immersive experiences.',
    icon: contentIcon,
  },
]

const conversionBenefits = [
  {
    title: 'Call-to-Action Optimization',
    description:
      'Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.',
    icon: ctaOptimizationIcon,
  },
  {
    title: 'Landing Page Efficiency',
    description:
      'Tailored landing pages are designed for maximum property lead conversion. They provide seamless user experiences and clear pathways for inquiry submission.',
    icon: landingPageIcon,
  },
  {
    title: 'Social Proof Utilization',
    description:
      'Leverage the power of testimonials and success stories from satisfied buyers to build trust and credibility, encouraging hesitant prospects to take action.',
    icon: socialProofIcon,
  },
  {
    title: 'Mobile-Friendly Experience',
    description:
      'With a responsive design approach, our strategies ensure a seamless browsing experience across all devices. This responsiveness enhances engagement and conversions by accommodating the preferences of on-the-go property seekers.',
    icon: mobileExperienceIcon,
  },
]

function App() {
  return (
    <main className="landing-page">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Osumare home">
          <img src={osumareLogo} alt="Osumare" />
        </a>

        <a className="contact-link" href="mailto:hello@osumare.in">
          Contact us
        </a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero__grid" aria-hidden="true" />
        <img className="hero__cityscape" src={cityscape} alt="" />

        <div className="hero__content" data-enter>
          <h1 className="hero__title" id="hero-title">
            Elevate <span>Real Estate Success</span> with Osumare&apos;s Digital
            Expertise
          </h1>
          <p className="hero__subtitle">
            Tailored Solutions for Thriving in the Digital Real Estate Landscape
          </p>
          <a className="primary-button" href="mailto:hello@osumare.in">
            Get started
          </a>
        </div>

        <img
          className="hero__house"
          src={heroHouse}
          alt="A house with a We Need Marketing sign"
        />
      </section>

      <section
        className="expertise-section"
        id="digital-mastery"
        aria-labelledby="expertise-title"
      >
        <h2 className="expertise-section__title" id="expertise-title">
          Real Estate-Focused Digital Mastery
        </h2>

        <div className="expertise-section__content">
          <img
            className="expertise-section__illustration"
            src={masteryIllustration}
            alt="A marketer climbing a rising arrow"
          />

          <div className="expertise-section__copy">
            <h3>Unlock the Potential of Digital Real Estate Excellence</h3>
            <p>
              At Osumare, we understand that the real estate landscape demands a
              digital presence that aligns with the intricacies of property
              marketing. Our range of specialized services is meticulously
              designed to catapult your brand&apos;s success in the ever-evolving
              digital property market.
            </p>
            <a
              className="primary-button primary-button--compact"
              href="mailto:hello@osumare.in"
            >
              Get started
            </a>
          </div>
        </div>
      </section>

      <section
        className="service-offerings"
        id="services"
        aria-labelledby="services-title"
      >
        <header className="service-offerings__header">
          <h2 id="services-title">Our Service Offerings</h2>
          <p>Strategies that Drive Property Market Excellence</p>
        </header>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <img className="service-card__icon" src={service.icon} alt="" />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>

        <a className="primary-button service-offerings__button" href="mailto:hello@osumare.in">
          Get started
        </a>
      </section>

      <section
        className="insights-section"
        id="real-estate-insights"
        aria-labelledby="insights-title"
      >
        <header className="insights-section__header">
          <h2 id="insights-title">
            Navigating Real Estate&apos;s Digital Landscape
          </h2>
          <p>Insights for Real Estate Marketing Advantage</p>
        </header>

        <div className="insights-layout">
          <div className="insight-list">
            {insights.map((insight) => (
              <article className="insight-card" key={insight.title}>
                <img src={insight.icon} alt="" />
                <div>
                  <h3>{insight.title}</h3>
                  <p>{insight.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="insights-visual">
            <img
              src={insightIllustration}
              alt="A real estate marketing expert presenting a strategy"
            />
          </div>
        </div>
      </section>

      <section
        className="conversion-section"
        id="property-conversions"
        aria-labelledby="conversion-title"
      >
        <header className="conversion-section__header">
          <h2 id="conversion-title">
            Driving Property Inquiries to Conversions
          </h2>
          <p>Streamlined Strategies for Real Estate Success</p>
        </header>

        <div className="conversion-layout">
          <div
            className="conversion-illustration"
            role="img"
            aria-label="A house viewed through a magnifying glass"
            style={{
              backgroundImage: `url("${conversionIllustrationSprite}")`,
            }}
          />

          <div className="conversion-copy">
            <h3>Optimized Path to Property Purchase</h3>
            <p>
              In the dynamic realm of real estate, the journey from a property
              inquiry to a successful conversion demands a well-crafted
              approach. At Osumare, we specialize in guiding potential buyers
              through this journey seamlessly, maximizing
              inquiries-turned-conversions with expert strategies.
            </p>
            <a className="primary-button primary-button--compact" href="mailto:hello@osumare.in">
              Get started
            </a>
          </div>
        </div>
      </section>

      <section
        className="conversion-benefits"
        aria-labelledby="conversion-benefits-title"
      >
        <h2 id="conversion-benefits-title">
          Driving Property Inquiries to Conversions
        </h2>

        <div className="conversion-benefits__grid">
          {conversionBenefits.map((benefit) => (
            <article className="conversion-benefit" key={benefit.title}>
              <img src={benefit.icon} alt="" />
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
