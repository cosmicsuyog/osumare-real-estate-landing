import { useState } from 'react'
import './App.css'
import cityscape from './assests/f996d0b61a1f447e69d2501a01940119aa42e5dd.png'
import masteryIllustration from './assests/cuate.png'
import heroHouse from './assests/Header image.png'
import heroGlow from './assests/Ellipse 190.png'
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
import peaceBlueGlow from './assests/Ellipse 193.png'
import peaceCoralGlow from './assests/Ellipse 192.png'
import ctaOptimizationIcon from './assests/icon9.png'
import landingPageIcon from './assests/icon (4).png'
import socialProofIcon from './assests/icon (5).png'
import mobileExperienceIcon from './assests/icon (6).png'
import testimonialVideo from './assests/Video.png'
import testimonialAvatar from './assests/Avatar of team.png'
import quoteMark from './assests/Symbol.png'
import previousArrow from './assests/scroll buttion.png'
import nextArrow from './assests/scroll buttion (1).png'
import socialX from './assests/pinterest-fill.png'
import socialFacebook from './assests/pinterest-fill (1).png'
import socialYouTube from './assests/pinterest-fill (2).png'
import socialPinterest from './assests/pinterest-fill (3).png'
import socialWhatsApp from './assests/whatsapp-fill.png'
import socialInstagram from './assests/whatsapp-fill (1).png'
import emailIcon from './assests/Vector (1).png'
import phoneIcon from './assests/Vector.png'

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

const expertiseHighlights = [
  {
    title: 'Effective CTAs',
    description:
      'See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.',
    icon: ctaOptimizationIcon,
  },
  {
    title: 'Conversion-Optimized Landing Pages',
    description:
      'Explore a case study where our landing page optimization increased property lead conversion rates by 30%.',
    icon: landingPageIcon,
  },
  {
    title: 'Trust Building with Social Proof',
    description:
      'Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates for a property development project.',
    icon: socialProofIcon,
  },
  {
    title: 'Mobile-First Success:',
    description:
      'Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users for a real estate agency.',
    icon: mobileExperienceIcon,
  },
]

const faqQuestion = '3. How does Osumare measure campaign success?'
const faqAnswer =
  'We believe in measurable results. Our data-driven approach means that every campaign’s performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.'

const footerMenu = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#digital-mastery' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#property-conversions' },
  { label: 'Blog', href: '#real-estate-insights' },
  { label: 'Career', href: 'mailto:hello@osumare.in?subject=Careers' },
]

const footerSocials = [
  { label: 'X', icon: socialX },
  { label: 'Facebook', icon: socialFacebook },
  { label: 'YouTube', icon: socialYouTube },
  { label: 'Pinterest', icon: socialPinterest },
  { label: 'WhatsApp', icon: socialWhatsApp },
  { label: 'Instagram', icon: socialInstagram },
]

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(2)
  const [contactSubmitted, setContactSubmitted] = useState(false)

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
        <img className="hero__glow" src={heroGlow} alt="" />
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

      <section
        className="expertise-highlights"
        aria-labelledby="expertise-highlights-title"
      >
        <h2 id="expertise-highlights-title">Our Expertise in Action</h2>
        <div className="expertise-highlights__grid">
          {expertiseHighlights.map((highlight) => (
            <article className="expertise-highlight" key={highlight.title}>
              <img src={highlight.icon} alt="" />
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="peace-section" aria-labelledby="peace-title">
        <img className="peace-section__glow-blue" src={peaceBlueGlow} alt="" />
        <img className="peace-section__glow-coral" src={peaceCoralGlow} alt="" />

        <div className="peace-section__content">
          <h2 id="peace-title">Your Peace of Mind</h2>
          <p>
            Through our conversion-focused strategies, we ensure that property
            seekers are not just visitors, but engaged prospects ready to make
            their next move in the real estate market.
          </p>
          <a className="primary-button peace-section__button" href="mailto:hello@osumare.in">
            Get started
          </a>
        </div>

        <header className="partners-preview">
          <h2>What Our Pharma Partners Say</h2>
          <p>Driving Transformations, One Brand at a Time</p>
        </header>
      </section>

      <section className="testimonial-section" aria-label="Client testimonial">
        <article className="testimonial-card">
          <div className="testimonial-card__video">
            <img
              src={testimonialVideo}
              alt="Tabish Khan sharing a video testimonial"
            />
          </div>

          <div className="testimonial-card__content">
            <div className="testimonial-card__byline">
              <img src={testimonialAvatar} alt="" />
              <strong>Tabish khan</strong>
              <img className="testimonial-card__quote" src={quoteMark} alt="" />
            </div>
            <p>
              Osumare&apos;s expertise in pharma marketing is unparalleled. Their
              strategies helped us navigate complex regulations while driving
              remarkable growth.
            </p>
          </div>
        </article>

        <div className="testimonial-controls" aria-hidden="true">
          <img src={previousArrow} alt="" />
          <img src={nextArrow} alt="" />
        </div>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <header className="faq-section__header">
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <p>
            Pinpoint your audience with precision, ensuring your marketing
            efforts reach those most likely to engage with your brand.
          </p>
        </header>

        <div className="faq-list">
          {[0, 1, 2].map((faqIndex) => {
            const isOpen = openFaq === faqIndex

            return (
              <article className="faq-item" key={faqIndex}>
                <button
                  className={`faq-item__question${isOpen ? ' is-open' : ''}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faqIndex}`}
                  onClick={() => setOpenFaq(isOpen ? null : faqIndex)}
                >
                  <span>{faqQuestion}</span>
                  <span className="faq-item__chevron" aria-hidden="true" />
                </button>
                {isOpen && (
                  <div className="faq-item__answer" id={`faq-answer-${faqIndex}`}>
                    <p>{faqAnswer}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </section>

      <section
        className="connect-section"
        id="contact"
        aria-labelledby="connect-title"
      >
        <img className="connect-section__glow-blue" src={peaceBlueGlow} alt="" />
        <img className="connect-section__glow-coral" src={peaceCoralGlow} alt="" />

        <header className="connect-section__header">
          <h2 id="connect-title">Connect with Our Digital Marketing Experts</h2>
          <p>
            Reach Out for Tailored Strategies and Results-Driven Solutions.
            <br />
            Let&apos;s Elevate Your Online Presence Together
          </p>
        </header>

        <form
          className="connect-card"
          onSubmit={(event) => {
            event.preventDefault()
            setContactSubmitted(true)
          }}
        >
          <div className="connect-card__fields">
            <div className="connect-card__inputs">
              <div className="connect-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="connect-field">
                <label htmlFor="contact-phone">Phone</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your Number"
                  required
                />
              </div>

              <div className="connect-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your Total No of Vehicles:"
                  required
                />
              </div>
            </div>

            <div className="connect-field connect-card__message">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Enter your Message."
              />
            </div>
          </div>

          <button className="primary-button connect-card__submit" type="submit">
            Get started
          </button>

          {contactSubmitted && (
            <p className="connect-card__status" role="status">
              Thank you! Our team will reach out shortly.
            </p>
          )}
        </form>
      </section>

      <footer className="site-footer">
        <div className="site-footer__panel">
          <div className="site-footer__brand-column">
            <a className="site-footer__brand" href="#home" aria-label="Osumare home">
              <img src={osumareLogo} alt="Osumare" />
            </a>
            <p className="site-footer__description">
              The best digital marketing agency in Pune with a proven track
              record of consistently delivering quality service.
            </p>

            <div className="site-footer__details">
              <h3>Address</h3>
              <p>
                Survey No. 43, Pathare Thube Nagar,
                <br />
                Road, Kharadi, Pune-14,
                <br />
                Maharashtra, India.
              </p>

              <h3>Contacts</h3>
              <a href="mailto:hello@osumare.in">
                <img src={emailIcon} alt="" />
                hello@osumare.in
              </a>
              <a href="tel:+918459876226">
                <img src={phoneIcon} alt="" />
                +91 8459 8762 26
              </a>
            </div>
          </div>

          <nav className="site-footer__menu" aria-label="Footer">
            <h2>Menu</h2>
            {footerMenu.map((item) => (
              <a href={item.href} key={item.label}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-footer__social">
            <h2>Social</h2>
            <div className="site-footer__social-icons">
              {footerSocials.map((social) => (
                <span key={social.label} aria-label={social.label}>
                  <img src={social.icon} alt={social.label} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="site-footer__copyright">
          © 2023 Osumare. All rights reserved.
        </p>
      </footer>
    </main>
  )
}

export default App
