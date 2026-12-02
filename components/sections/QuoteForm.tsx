import { useState, type FormEvent, type HTMLInputTypeAttribute } from 'react';
import { useRouter } from 'next/router';
import { Arrow } from '@components/layout/SiteLayout';
import ServiceLink from '@components/sections/ServiceLink';
import { LEGAL_PATH } from '@data/client';
import { QUOTE_SERVICES, type QuoteService } from '@data/services';
import styles from '@/styles/Contact.module.css';
import siteStyles from '@/styles/Site.module.css';

const FORM_ENDPOINT = 'https://formspree.io/f/xeajyayy';
const serviceOptions = Object.keys(QUOTE_SERVICES) as QuoteService[];

export default function QuoteForm({ city }: { city?: string }) {
  const { query } = useRouter();
  const [serviceChoices, setServiceChoices] = useState<Partial<Record<QuoteService, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || submitted) return;

    const { action, method } = event.currentTarget;
    const body = new FormData(event.currentTarget);
    setLoading(true);
    setError('');

    try {
      const response = await fetch(action, {
        method,
        body,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        const result = await response.json().catch(() => null);
        const messages = Array.isArray(result?.errors)
          ? result.errors.map((item: { message?: string }) => item?.message).filter(Boolean)
          : [];
        setError(messages.join(', ') || 'Votre demande n’a pas pu être envoyée. Réessayez ou écrivez directement à Léna par e-mail.');
      }
    } catch {
      setError('Une erreur réseau est survenue. Vérifiez votre connexion puis réessayez.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div role="status">
        {submitted && (
          <div className={styles.confirmation}>
            <h3>Message reçu, merci !</h3>
            <p>Je reviens vers vous sous 24 h ouvrées.</p>
          </div>
        )}
      </div>
      {!submitted && (
        <>
          <p id="quote-required" className={styles.requiredNote}>
            Les champs marqués d’un astérisque (*) sont obligatoires.
          </p>
          <form
            className={styles.form}
            action={FORM_ENDPOINT}
            method="post"
            onSubmit={submitQuote}
            aria-labelledby="quote-title"
            aria-describedby="quote-required"
            aria-busy={loading}
          >
            <input type="hidden" name="_subject" value="Nouveau devis depuis lena-renove.com" />
            <div className={styles.fields}>
              <Field name="firstname" label="Prénom" autoComplete="given-name" />
              <Field name="lastname" label="Nom" autoComplete="family-name" />
              <Field className={styles.contactField} name="email" label="Adresse e-mail" type="email" autoComplete="email" />
              <Field className={styles.contactField} name="phone" label="Téléphone" type="tel" autoComplete="tel" />
              <Field defaultValue={city} className={styles.cityField} name="city" label="Ville du chantier" placeholder="Ex. Pontoise, Cergy ou Vétheuil" />
            </div>

            {!city && (
              <fieldset aria-describedby="services-hint">
                <legend className={styles.label}>Type de prestation <span>(facultatif)</span></legend>
                <p id="services-hint" className={styles.servicesHint}>
                  Vous pouvez sélectionner plusieurs prestations. Pour un devis de <ServiceLink service="peinture">peinture intérieure</ServiceLink>, indiquez les pièces à peindre dans votre message.
                </p>
                <div className={styles.services}>
                  {serviceOptions.map((service) => (
                    <label key={service} className={styles.service}>
                      <input
                        type="checkbox"
                        name="services[]"
                        value={QUOTE_SERVICES[service]}
                        checked={serviceChoices[service] ?? (query.prestation === service)}
                        onChange={(event) => {
                          const { checked } = event.currentTarget;
                          setServiceChoices((choices) => ({ ...choices, [service]: checked }));
                        }}
                      />
                      {QUOTE_SERVICES[service]}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <div>
              <label htmlFor="message" className={styles.label}>Votre message <RequiredMark /></label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Surface approximative, état des murs, délai souhaité..."
                className={styles.control}
              />
            </div>

            <div className={styles.consent}>
              <input type="checkbox" id="quote-consent" required />
              <p>
                Votre demande est transmise via Formspree.{' '}
                <label htmlFor="quote-consent">J’ai pris connaissance des informations sur le traitement de mes données.</label>{' '}
                <a href={`${LEGAL_PATH}#donnees-personnelles`} target="_blank" rel="noopener" aria-label="Données personnelles dans les mentions légales (nouvel onglet)">Mentions légales</a>.
              </p>
            </div>

            {error && <p className={styles.error} role="alert">{error}</p>}

            <button type="submit" className={`${siteStyles.button} ${siteStyles.primaryButton} ${styles.submit}`} disabled={loading}>
              {loading ? 'Envoi…' : 'Envoyer ma demande'}
              <Arrow />
            </button>
          </form>
        </>
      )}
    </>
  );
}

function RequiredMark() {
  return <span className={styles.requiredMark} aria-hidden="true">*</span>;
}

function Field({ name, label, type = 'text', autoComplete, placeholder, defaultValue, className }: {
  name: string;
  label: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  placeholder?: string;
  defaultValue?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className={styles.label} htmlFor={name}>{label} <RequiredMark /></label>
      <input
        className={styles.control}
        type={type}
        id={name}
        name={name}
        autoComplete={autoComplete}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required
      />
    </div>
  );
}
