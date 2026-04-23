import { sections, type Section as SectionData } from './data/sections';
import { SideNav } from './components/SideNav';
import { TitleSection } from './components/TitleSection';
import { RevealSection } from './components/RevealSection';
import { ChipsSection } from './components/ChipsSection';
import { VideoSection } from './components/VideoSection';
import { NumberGuessSection } from './components/NumberGuessSection';
import { StagesStack } from './components/StagesStack';
import { RolesSpotlight } from './components/RolesSpotlight';
import { IdeaSection } from './components/IdeaSection';
import { FoleySection } from './components/FoleySection';
import { PosterRow } from './components/PosterRow';
import { DiscussionSection } from './components/DiscussionSection';
import { ClosingSection } from './components/ClosingSection';

function renderSection(s: SectionData) {
  switch (s.kind) {
    case 'title':
      return (
        <TitleSection
          key={s.id}
          id={s.id}
          number={s.number}
          title={s.title}
          subtitle={s.subtitle}
          tagline={s.tagline}
        />
      );
    case 'reveal':
      return (
        <RevealSection
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          question={s.question}
          lead={s.lead}
          reveals={s.reveals}
          revealLabel={s.revealLabel}
        />
      );
    case 'chips':
      return (
        <ChipsSection
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          question={s.question}
          chips={s.chips}
          footer={s.footer}
        />
      );
    case 'video':
      return (
        <VideoSection
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          title={s.title}
          src={s.src}
          credit={s.credit}
        />
      );
    case 'numberGuess':
      return (
        <NumberGuessSection
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          question={s.question}
          lead={s.lead}
          answer={s.answer}
          caption={s.caption}
          comparison={s.comparison}
        />
      );
    case 'stages':
      return (
        <StagesStack
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          title={s.title}
          lead={s.lead}
        />
      );
    case 'roles':
      return (
        <RolesSpotlight
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          title={s.title}
          lead={s.lead}
        />
      );
    case 'idea':
      return (
        <IdeaSection
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          title={s.title}
          banks={s.banks}
          reveal={s.reveal}
        />
      );
    case 'foley':
      return (
        <FoleySection
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          title={s.title}
          lead={s.lead}
          pairs={s.pairs}
        />
      );
    case 'posters':
      return (
        <PosterRow
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          title={s.title}
          items={s.items}
        />
      );
    case 'discussion':
      return (
        <DiscussionSection
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          title={s.title}
          prompts={s.prompts}
        />
      );
    case 'closing':
      return (
        <ClosingSection
          key={s.id}
          id={s.id}
          number={s.number}
          eyebrow={s.eyebrow}
          title={s.title}
          src={s.src}
          credit={s.credit}
          thanks={s.thanks}
        />
      );
  }
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-cream">
      <div className="grain" aria-hidden />
      <SideNav />
      <main className="md:pl-64">
        {sections.map(renderSection)}
        <footer className="border-t border-amber/10 px-8 py-10 text-center text-cream/40 text-xs uppercase tracking-[0.3em]">
          Film Club · Careers in Film · Built for our weekly session
        </footer>
      </main>
    </div>
  );
}
