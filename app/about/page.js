import Link from 'next/link';
import Icon from '@/components/Icon';
import {
  SCHOOL_ADDRESS_1,
  SCHOOL_ADDRESS_2,
  SCHOOL_ESTABLISHED,
  SCHOOL_MOTTO,
  SCHOOL_NAME,
} from '@/lib/site';

export const metadata = {
  title: 'About Us',
  description: `Discover the story, mission, vision, values and people of ${SCHOOL_NAME} — a nurturing nursery and primary school in Nampunge, Wakiso, Uganda.`,
  keywords:
    'about Ebenezer Junior School, school mission Uganda, school vision, school history Nampunge, founders, academic team',
  alternates: { canonical: '/about' },
};

const directors = [
  {
    title: 'Founding Director',
    text: 'Guides the school’s founding vision, values and long-term development.',
  },
  {
    title: 'Director',
    text: 'Oversees school operations, partnerships and community relations.',
  },
  {
    title: 'Head Teacher',
    text: 'Leads academic life, teacher development and learner welfare.',
  },
  {
    title: 'Board of Governors',
    text: 'Provides oversight, accountability and strategic guidance.',
  },
];

const academicTeam = [
  {
    image: '/assets/images/headmaster.jpg',
    alt: 'The Head Teacher of Ebenezer Junior School',
    title: 'Head Teacher',
    text: 'Leadership and whole-school academic direction.',
  },
  {
    image: '/assets/images/g-classroom.jpg',
    alt: 'A teacher guiding learners in class',
    title: 'Classroom Teaching',
    text: 'Experienced teachers who know every child by name.',
  },
  {
    image: '/assets/images/g-nursery.jpg',
    alt: 'Young learners in the nursery section',
    title: 'Nursery & Early Years',
    text: 'Play-based care that gives our youngest learners a strong start.',
  },
  {
    image: '/assets/images/g-library.jpg',
    alt: 'Learners reading in the school library',
    title: 'Learner Support',
    text: 'Reading, assessment and individual support for every learner.',
  },
];

export default function AboutPage() {
  return (
    <main id="main" className="about-page">
      {/* About Us */}
      <section className="about-block" id="about">
        <div className="container">
          <h2 className="about-heading">About Us</h2>
          <div className="about-panel reveal">
            <div className="about-panel__text">
              <p>
                {SCHOOL_NAME} is a private mixed day and nursery school located on {SCHOOL_ADDRESS_1} in{' '}
                {SCHOOL_ADDRESS_2}, Uganda.
              </p>
              <p>
                We offer a balanced, child-centred education from Nursery to P7, following the Ugandan
                national curriculum. Our small classes, caring teachers and safe campus give every child
                the confidence to learn and grow.
              </p>
              <p>
                Ebenezer is committed to holistic education that combines academic excellence with
                character development, discipline, moral guidance and co-curricular activities — so every
                child leaves us ready for the next stage of life.
              </p>
            </div>
            <figure className="about-panel__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/about-main.jpg"
                alt="Learners at Ebenezer Junior School"
                loading="eager"
                width="1024"
                height="768"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Motto */}
      <section className="about-block" id="mission">
        <div className="container">
          <h2 className="about-heading">Our Mission, Vision &amp; Motto</h2>
          <div className="about-mv">
            <article className="about-mv__card reveal d-1">
              <h3>Mission</h3>
              <p>
                To provide quality, affordable and Christ-centred education that nurtures every child
                academically, morally and socially — preparing confident, disciplined and creative future
                leaders.
              </p>
            </article>
            <article className="about-mv__card reveal d-2">
              <h3>Vision</h3>
              <p>
                To be the leading nursery and primary school in Wakiso District — a beacon of academic
                excellence, character formation and joyful learning that parents trust and children love.
              </p>
            </article>
            <article className="about-mv__card reveal d-3">
              <h3>Motto</h3>
              <p>
                <strong>{SCHOOL_MOTTO}</strong>
                <br />
                The values woven through everything we teach and every moment a child spends with us.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="about-block" id="history">
        <div className="container">
          <h2 className="about-heading">Our History</h2>
          <div className="about-panel about-panel--reverse reveal">
            <figure className="about-panel__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/african-kids-group.jpg"
                alt="Ebenezer Junior School learners through the years"
                loading="lazy"
                width="1024"
                height="683"
              />
            </figure>
            <div className="about-panel__text">
              <p>
                Established in {SCHOOL_ESTABLISHED}, Ebenezer Junior School began with a small class of
                nursery children and a big dream — to give every child a loving, excellent start.
              </p>
              <p>
                Guided by strong leadership and a clear vision, the school has grown into a thriving
                nursery and primary community. New classrooms, a computer lab, a library, a swimming
                programme and special-needs support have all been added along the way.
              </p>
              <p>
                Today, hundreds of confident young learners call Ebenezer home, and our graduates move on
                to succeed in secondary schools across Uganda. We continue to grow while holding on to the
                belief that started it all: Every Child Matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders & Directors */}
      <section className="about-block" id="founders">
        <div className="container">
          <h2 className="about-heading">Founders &amp; Directors</h2>
          <div className="about-team">
            {directors.map((person, index) => (
              <article className={`about-team__card reveal d-${index + 1}`} key={person.title}>
                <h3>{person.title}</h3>
                <p>{person.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Team */}
      <section className="about-block" id="academic-team">
        <div className="container">
          <h2 className="about-heading">Academic Team</h2>
          <div className="about-academic">
            {academicTeam.map((member, index) => (
              <figure className={`about-academic__card reveal d-${index + 1}`} key={member.title}>
                <div className="about-academic__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={member.image} alt={member.alt} loading="lazy" />
                </div>
                <figcaption>
                  <h3>{member.title}</h3>
                  <p>{member.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Closing link */}
      <section className="about-block about-block--cta">
        <div className="container about-cta reveal">
          <div>
            <h2>Come and see our school for yourself</h2>
            <p>Book a visit, meet our team and experience the warm, joyful learning that happens here every day.</p>
          </div>
          <Link className="btn btn--gold" href="/admissions">
            <Icon name="send" /> Apply for Admission
          </Link>
        </div>
      </section>
    </main>
  );
}
