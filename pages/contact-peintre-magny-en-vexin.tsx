import SEO from '@components/layout/SEO';
import SiteLayout, { Arrow, ArrowLink } from '@components/layout/SiteLayout';
import PageHero from '@components/sections/PageHero';
import QuoteForm from '@components/sections/QuoteForm';
import ServiceLink from '@components/sections/ServiceLink';
import { CLIENT, CONTACT_PATH } from '@data/client';
import { buildHousePainter } from '@data/schemas';
import styles from '@/styles/Contact.module.css';
import siteStyles from '@/styles/Site.module.css';

const EMAIL_LINK = `mailto:${CLIENT.email}`;
const MAP_ADDRESS = `${CLIENT.address.street}, ${CLIENT.address.postalCode} ${CLIENT.address.locality}`;
const mapQuery = encodeURIComponent(MAP_ADDRESS);
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
const MAP_EMBED_URL = `https://www.google.com/maps?q=${mapQuery}&hl=fr&output=embed`;

const title = 'Contact et devis pour vos travaux de peinture · Léna Rénove';
const description = 'Décrivez vos travaux à Léna Rénove par formulaire ou par e-mail. Devis gratuit sous 24 h après visite, depuis Vétheuil.';

export default function Contact() {
  return (
    <>
      <SEO title={title} description={description} path={CONTACT_PATH}
        breadcrumb={{ label: 'Contact' }} pageType="ContactPage" mainEntity={buildHousePainter()} />
      <SiteLayout
        page="contact"
        contactIntro={<>Pour <ServiceLink service="vinyle">rénover vos meubles de cuisine avec un film adhésif</ServiceLink>, indiquez dans votre demande quels éléments vous souhaitez habiller.</>}
      >
        <PageHero
          id="contact-hero-title"
          breadcrumb="Contact"
          eyebrow="Contact et devis"
          title={<>Contact et <em>demande de devis.</em></>}
          description={<>Vous échangez directement avec Léna, qui réalisera vos travaux. Consultez <ServiceLink service="overview">les prestations proposées</ServiceLink> pour préciser votre projet. Le devis est gratuit et envoyé sous 24&nbsp;h après visite.</>}
        >
          <ArrowLink href={EMAIL_LINK} className={siteStyles.textLink}>Écrire à Léna par e-mail</ArrowLink>
        </PageHero>

        <section id="contact" className={styles.details} aria-labelledby="quote-title" tabIndex={-1}>
          <div className={`${siteStyles.container} ${styles.columns}`}>
            <div>
              <h2 id="quote-title" className={styles.formTitle}>Votre demande de devis</h2>
              <QuoteForm />
              <ContactMap />
            </div>
            <ContactDetails />
          </div>
        </section>
      </SiteLayout>
    </>
  );
}

function ContactDetails() {
  const siret = CLIENT.siret.replace(/^(\d{3})(\d{3})(\d{3})(\d{5})$/, '$1 $2 $3 $4');

  return (
    <aside className={styles.sidebar} aria-labelledby="direct-contact-title">
      <div className={styles.direct}>
        <p className={siteStyles.eyebrow}>Contact direct</p>
        <h2 id="direct-contact-title">Parler à Léna</h2>
        <a href={EMAIL_LINK} className={styles.directLink}>
          <span>
            <span className={styles.directLabel}>E-mail</span>
            {CLIENT.email}
          </span>
          <Arrow />
        </a>
        <a href={CLIENT.instagram} target="_blank" rel="noopener noreferrer" className={styles.directLink}>
          <span>
            <span className={styles.directLabel}>Instagram</span>
            {CLIENT.instagramHandle}
          </span>
          <Arrow />
        </a>
        <p className={styles.directNote}>
          Pour une <ServiceLink service="papier-peint">pose de papier peint</ServiceLink>, vous pouvez indiquer par e-mail les dimensions du mur et le revêtement choisi.
        </p>
      </div>

      <div className={styles.office}>
        <div>
          <h3>Siège</h3>
          <p>
            {CLIENT.address.street}<br />
            {CLIENT.address.postalCode} {CLIENT.address.locality}<br />
            Val-d’Oise, {CLIENT.address.region}
          </p>
          <p className={styles.registration}>SIRET {siret} · {CLIENT.rcs}</p>
        </div>
        <div className={styles.hours}>
          <h3>Horaires</h3>
          <p>Du lundi au vendredi, de 8 h à 18 h.</p>
        </div>
      </div>
      <div className={styles.office}>
        <h3>Carte</h3>
        <p>{MAP_ADDRESS}</p>
        <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className={`${siteStyles.textLink} ${styles.mapLink}`}>
          Ouvrir dans Google Maps <span className="sr-only">(nouvel onglet)</span>
          <Arrow />
        </a>
      </div>
    </aside>
  );
}

function ContactMap() {
  return (
    <iframe
      className={styles.mapFrame}
      title={`Google Maps – ${MAP_ADDRESS}`}
      src={MAP_EMBED_URL}
      width={600}
      height={450}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  );
}
