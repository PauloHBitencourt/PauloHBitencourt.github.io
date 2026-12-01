import { About } from '@/components/about';
import { Contact } from '@/components/contact';
import { Education } from '@/components/education';
import { Hero } from '@/components/hero';
import { Projects } from '@/components/projects';
import { structuredData } from '@/data/structured-data';

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <Hero />
      <Projects />
      <About />
      <Education />
      <Contact />
    </>
  );
}
