import { authorIntro, substackUrl } from "../content";
import { AuthorPortrait, SectionHeader, SiteShell } from "../components/site-shell";
import { createPageMetadata } from "../metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "CJW Armstrong is a Canadian author and playwright living in Dublin, Ireland. Read about the church, pulp science fiction, and quantum questions that shape his writing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <SiteShell currentPath="/about">
      <section className="about-layout">
        <AuthorPortrait full />

        <div className="about-layout__copy">
          <SectionHeader
            as="h1"
            eyebrow="About the author"
            title="CJW Armstrong"
            description={authorIntro}
          />

          <div className="author-bio">
            <p>
              The son of a pastor, church life has always been the backdrop to
              Armstrong’s formative experiences. People say that pastor’s kids
              turn out only one of two ways—either becoming a pastor themselves,
              or swearing off religion completely. Armstrong has always navigated
              a strange liminal space between these two. It’s never been easy,
              but it has afforded him a unique perspective on all things
              ‘worldly’ and otherwise, something which he often explores in his
              writing.
            </p>
            <p>
              For basically his entire life, Armstrong has been drawn to the
              strange and obscure. It might have something to do with all the
              Golden Age pulp science fiction he picked up from the thrift
              stores when he was younger, mesmerized by the vintage artwork.
              It might have been all the ’90s anime and video games he consumed
              as an impressionable and oftentimes lonesome youngster. Whatever
              the case, he maintains that the world is so much weirder than any
              of us give it credit for—one only has to take a quick dip into the
              world of quantum mechanics, for instance, to get a sense of how
              wobbly reality can be—and that the stories we tell one another
              ought to reckon with that uncomfortable truth.
            </p>
            <p>
              These days, when he isn’t busy crafting tales that do precisely
              that, he’s most likely spending time with his lovely family,
              petting his lovely cat, or enjoying a lovely cup of dark roast
              coffee. And probably puzzling over whether human consciousness
              really does collapse the wavefunction and render the fundamental
              indeterminacy of the quantum world into a parsable state that we
              perceive as ‘reality’.
            </p>
          </div>

          <a
            className="button button--ghost"
            href={substackUrl}
            rel="noreferrer"
            target="_blank"
          >
            Read The Pneumanaut
          </a>
        </div>
      </section>

      <section className="feature-panel">
        <blockquote className="quote-banner quote-banner--mountain">
          <span>“</span>
          <div>
            <p>
              A pneumanaut wonders and wanders: seeking hidden meaning in
              science fiction, faith, myth, and the deepest cosmological
              questions.
            </p>
            <cite>The Pneumanaut</cite>
          </div>
        </blockquote>
      </section>
    </SiteShell>
  );
}
