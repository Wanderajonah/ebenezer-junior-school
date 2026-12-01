import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { SCHOOL_NAME } from '@/lib/site';

export const metadata = {
  title: 'Admissions',
  description: `Admissions are open at ${SCHOOL_NAME} Nampunge. Learn about our simple admission process, required documents, school visits, interviews and enrolment.`,
  keywords:
    'school admission Uganda, enrollment, school documents required, nursery admission Wakiso, primary admission, Ebenezer Junior School admission',
  alternates: { canonical: '/admissions' },
};

const facts = [
  { icon: 'baby', title: 'From 1½ years', text: 'Nursery & early years' },
  { icon: 'book', title: 'Nursery – P7', text: 'A full learning journey' },
  { icon: 'users', title: 'Small classes', text: 'Every child known by name' },
  { icon: 'shield', title: 'Safe campus', text: 'Secure, child-friendly grounds' },
];

const steps = [
  { num: '1', title: 'Visit the School', text: 'Book a visit, tour our campus and meet the teachers. We welcome families any school day from 8:00am to 5:00pm.' },
  { num: '2', title: 'Collect the Enrolment Form', text: 'Pick up a form from the school office, or call or email us and we will send one to you. Complete it with your child’s details.' },
  { num: '3', title: 'Submit Documents', text: 'Hand in the required documents listed below. Our team will review them and guide you through the next step.' },
  { num: '4', title: 'Child Interview & Assessment', text: 'A friendly, informal meeting where our teachers get to know your child. It is a happy conversation, not an exam.' },
  { num: '5', title: 'Confirmation & Enrolment', text: 'Once accepted, complete the enrolment fee and receive your child’s welcome pack. Then get ready for their first day!' },
];

const documents = [
  'Child’s birth certificate',
  'Immunisation / child health card',
  'Two passport-size photos of the child',
  'Parent / guardian National ID or passport',
  'Previous school report (for P2 and above)',
  'Completed admission form',
  'Transfer letter from previous school (where applicable)',
];

const faqs = [
  { q: 'From what age can my child join the school?', a: 'Children can join from 1½ years in our nursery section and up to Primary level in the primary section. We accept learners at any stage of the academic year, space permitting.' },
  { q: 'How do I get an admission form?', a: 'Collect one from the school office any school day between 8:00am and 5:00pm, or contact us and we will send one to you by email or arrange collection.' },
  { q: 'When are admissions open?', a: 'Admissions are open all year round. However, places fill quickly at the start of each term, so we encourage families to apply early to secure a place.' },
  { q: 'Do you provide school transport?', a: 'Yes. We offer reliable, safe school transport to and from school across surrounding areas in Wakiso. Transport routes are shared at enrolment.' },
];

export default function AdmissionsPage() {
  return (
    <main id="main" className="admissions-page">
      {/* Page hero */}
      <section className="page-hero" style={{ backgroundImage: "url('/assets/images/g-campus.jpg')" }} aria-label="Admissions open">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>&rsaquo;</span> <span>Admissions</span>
          </nav>
          <h1>Admissions Open</h1>
          <p>We are accepting new learners for this academic year. Give your child the warm, excellent start they deserve.</p>
          <div className="hero-buttons admit-hero__actions">
            <a className="btn btn--gold btn--shine" href="#process"><Icon name="send" /> How to apply</a>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="admit-facts" aria-label="Admissions at a glance">
        <div className="container">
          <div className="admit-facts__inner reveal">
            {facts.map((fact) => (
              <div className="admit-fact" key={fact.title}>
                <span className="admit-fact__icon"><Icon name={fact.icon} /></span>
                <div>
                  <h3>{fact.title}</h3>
                  <p>{fact.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section section--tight" id="process">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Admission Process</span>
            <h2>Joining Ebenezer is easy</h2>
            <p className="lead">Five simple steps from your first visit to your child’s first day.</p>
          </div>

          <ol className="admit-timeline">
            {steps.map((step, index) => (
              <li className={`admit-step reveal d-${(index % 4) + 1}`} key={step.num}>
                <div className="admit-step__marker" aria-hidden="true">{step.num}</div>
                <div className="admit-step__body">
                  <h3><span className="sr-only">Step {step.num}: </span>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Documents */}
      <section className="section section--tint section--tight" id="requirements">
        <div className="container split">
          <div className="split-text reveal">
            <span className="eyebrow">Required Documents</span>
            <h2>What to bring when enrolling</h2>
            <p>To complete your child’s enrolment, please prepare the following documents. Our office team is always happy to help if anything is missing.</p>
            <div className="doc-list" style={{ marginTop: 26 }}>
              <h3><Icon name="file-text" /> Required Documents</h3>
              <ul>
                {documents.map((document) => (
                  <li key={document}><Icon name="check-circle" /> {document}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="split-media reveal">
            <div className="img-frame" style={{ aspectRatio: '4 / 3.6' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/about-secondary.jpeg" alt="Learning materials awaiting our new learners" loading="lazy" width="800" height="720" />
            </div>
            <div className="media-badge">
              <span className="yr">P1–P7</span>
              <span className="tx">Nursery &amp; Primary</span>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="section section--tight" id="apply">
        <div className="container">
          <div className="cta reveal" style={{ backgroundImage: "url('/assets/images/cta-bg.jpg')" }}>
            <div className="container">
              <h2>Ready to apply?</h2>
              <p>Our admissions team is ready to welcome you. Send us an enquiry and we will guide you through every step.</p>
              <div className="cta-buttons">
                <Link className="btn btn--gold btn--shine" href="/contact"><Icon name="send" /> Admission Enquiry</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--tint" id="faq">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Admission FAQ</span>
            <h2>Frequently asked questions</h2>
            <p className="lead">Answers to the questions parents ask us most.</p>
          </div>

          <FaqAccordion items={faqs} />
        </div>
      </section>
    </main>
  );
}
