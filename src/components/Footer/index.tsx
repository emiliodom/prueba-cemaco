import './Footer.scss'
import { CardsSection } from './components/CardsSection'
import { StripButtons } from './components/StripButtons'
import { FooterLinks } from './components/FooterLinks'
import { Certifications } from './components/Certifications'
import { Newsletter } from './components/Newsletter'
import { FooterBottom } from './components/FooterBottom'

export const Footer = () => {
  return (
    <footer className="site-footer">
      <CardsSection />
      <StripButtons />
      <div className="site-footer__main">
        <FooterLinks />
        <Certifications />
        <Newsletter />
      </div>
      <FooterBottom />
    </footer>
  )
}
