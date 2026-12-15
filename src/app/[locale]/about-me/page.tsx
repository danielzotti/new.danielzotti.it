import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { config } from "src/config";
import { InternalPageLayout } from "src/shared/layouts/internal-page-layout/internal-page-layout";
import { buildMetadata } from "src/utils/metadata";
import { getTranslations } from "next-intl/server";
import { Locale } from "src/i18n";
import styles from "./page.module.scss";
import { ScrollReveal } from "src/components/scroll-reveal/scroll-reveal";
import { TiltCard } from "src/components/tilt-card/tilt-card";
import { GradientText } from "src/components/gradient-text/gradient-text";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return buildMetadata({
    title: config.pageTitle(t("title")),
    description: t("metaDescription"),
    path: config.urls.aboutMe,
    locale: locale as "en" | "it",
  });
}

export const dynamic = "force-static";

export async function generateStaticParams() {
  return config.locales.supported.map((locale) => ({
    locale,
  }));
}

export default async function AboutMePage(props: {
  params: Promise<{ locale: string }>;
}) {
  const params = await props.params;
  const locale = params.locale as Locale;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  const l = {
    it: {
      stageImprovisation: (
        <>
          Dal 2022 faccio improvvisazione teatrale a Trieste con{" "}
          <Link href="https://www.improvvisamente.info/" target="_blank" rel="noopener noreferrer">
            Improvvisamente Trieste APS
          </Link>
          : un&#39;associazione fantastica che mi tiene presente, reattivo e
          connesso alle persone.
        </>
      ),
      stageStandup: (
        <>
          Faccio parte dei{" "}
          <Link href="https://www.gincomici.it" target="_blank" rel="noopener noreferrer">
            Gin Comici
          </Link>{" "}
          e nelle nostre serate nei locali in FVG introduco i comici e porto
          monologhi originali.
        </>
      ),
      stageMurder: (
        <>
          Collaboro come attore con{" "}
          <Link href="https://www.indiziosi.it" target="_blank" rel="noopener noreferrer">
            Gli Indiziosi
          </Link>
          , unendo teatro e interazione con il pubblico per risolvere misteri
          tra una portata e l&#39;altra.
        </>
      ),
      stageAirBand: (
        <>
          Con il mio gruppo, i <em>Ban Halen</em>, ho vinto lo storico{" "}
          <Link
            href="https://youtu.be/vlEJ2PjwD9c?si=6U711-Pd85GigaTL&t=28"
            target="_blank"
            rel="noopener noreferrer"
          >
            Air Band Contest
          </Link>{" "}
          al Round Midnight / Stazione Rogers nel 2012 con mash-up epici e
          performance divertenti.
        </>
      ),
      creativeCoding: (
        <>
          Costruisco esperimenti digitali giocosi come il{" "}
          <Link
            href="https://meteoropathic-website.danielzotti.it"
            target="_blank"
            rel="noopener noreferrer"
          >
            Meteoropathic Website
          </Link>
          , il{" "}
          <Link
            href="https://danielzotti.github.io/fake-3d-website-next"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fake 3D Website
          </Link>
          ,{" "}
          <Link href="https://slide-roulette.danielzotti.it" target="_blank" rel="noopener noreferrer">
            Slide Roulette
          </Link>{" "}
          e molti altri che potete trovare nei miei{" "}
          <Link href="/projects">progetti</Link> o{" "}
          <Link href="/open-source">repository open source</Link>.
        </>
      ),
      creativePodcasting: (
        <>
          Co-conduco{" "}
          <Link href="https://www.shiftatiditesta.it" target="_blank" rel="noopener noreferrer">
            Shiftati di Testa
          </Link>{" "}
          con Stefano, parlando di tecnologia, leadership, crescita personale e
          tutto ciò che ci fa dire “WOW!”
        </>
      ),
      triesteClanfe: (
        <>
          <Link
            href="https://www.spiz.it/olimpiadi-dele-clanfe"
            target="_blank"
            rel="noopener noreferrer"
          >
            Olimpiade dele Clanfe
          </Link>{" "}
          è una storica e stravagante gara triestina di tuffi: vince chi schizza
          di più ma anche la scenetta più divertente.
        </>
      ),
      triesteRampigada: (
        <>
          <Link href="https://www.spiz.it/rampigada-santa" target="_blank" rel="noopener noreferrer">
            Rampigada Santa
          </Link>{" "}
          è una durissima corsa di 2 km in salita a Trieste: la faccio a piedi
          (ma si può fare anche in bici), spesso distribuendo birre fredde a
          metà percorso per supporto morale ai partecipanti.
        </>
      ),
      triesteCarnival: (
        <>
          Partecipo al{" "}
          <Link href="https://www.carnevaldemuja.com/" target="_blank" rel="noopener noreferrer">
            Carnevale di Muggia
          </Link>{" "}
          con costumi satirici ispirati all&#39;attualità, e sì: ho preso parte
          anche a flashmob e vari eventi nel centro di Trieste.
        </>
      ),
      triesteInVento: (
        <>
          Nel 2017 ho vinto il concorso InVento Trieste progettando logo
          turistico della città, slogan{" "}
          <strong>&#34;We are inTRIESTEing&#34;</strong> e{" "}
          <Link
            href="https://www.youtube.com/watch?v=TNriqgg1a_Y"
            target="_blank"
            rel="noopener noreferrer"
          >
            video
          </Link>{" "}
          promozionale.
        </>
      ),
      eventsImprobora: (
        <>
          <Link href="https://improbora.improvvisamente.info" target="_blank" rel="noopener noreferrer">
            ImproBora
          </Link>{" "}
          è un festival di improvvisazione teatrale a Trieste che co-organizzo
          dal 2025: workshop con insegnanti internazionali, cene in location
          splendide, spettacoli incredibili e un tocco di{" "}
          <Link
            href="https://dialetticon.blogspot.com/2011/01/morbin.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <em>&#34;morbin&#34;</em>
          </Link>
          .
        </>
      ),
      eventsCorporate: (
        <>
          Ho progettato format coinvolgenti come <strong>Fortigames</strong>{" "}
          (torneo multisport aziendale) e <strong>Fortitudex</strong> (gioco
          aziendale interattivo stile Pokemon) per{" "}
          <Link href="https://fortitudegroup.it/" target="_blank" rel="noopener noreferrer">
            Fortitude Group
          </Link>
          .
        </>
      ),
      eventsSports: (
        <>
          Dopo oltre 20 anni di calcio a 11 agonistico con l&#39;
          <Link href="http://esperia.danielzotti.it" target="_blank" rel="noopener noreferrer">
            Esperia
          </Link>{" "}
          e 2 anni di tennis tavolo, oggi mi tengo in forma camminando per
          Trieste verso l&#39;ufficio, pensando a nuove idee (e ai gelati).
        </>
      ),
    },
    en: {
      stageImprovisation: (
        <>
          Since 2022, I have been actively practicing theatre improvisation in
          Trieste with{" "}
          <Link href="https://www.improvvisamente.info/" target="_blank" rel="noopener noreferrer">
            Improvvisamente Trieste APS
          </Link>
          : a fantastic association that keeps me present, reactive, and fully
          connected with people.
        </>
      ),
      stageStandup: (
        <>
          I am an active performer and host in{" "}
          <Link href="https://www.gincomici.it" target="_blank" rel="noopener noreferrer">
            Gin Comici
          </Link>
          , presenting comedians and delivering original monologues across FVG
          venues.
        </>
      ),
      stageMurder: (
        <>
          I collaborate as an actor with{" "}
          <Link href="https://www.indiziosi.it" target="_blank" rel="noopener noreferrer">
            Gli Indiziosi
          </Link>
          , blending theatre and immersive audience interaction to solve
          mysteries between dinner courses.
        </>
      ),
      stageAirBand: (
        <>
          Alongside my group <em>Ban Halen</em>, I won the historic{" "}
          <Link
            href="https://youtu.be/vlEJ2PjwD9c?si=6U711-Pd85GigaTL&t=28"
            target="_blank"
            rel="noopener noreferrer"
          >
            2012 Air Band Contest
          </Link>{" "}
          at Round Midnight / Stazione Rogers with epic mash-ups.
        </>
      ),
      creativeCoding: (
        <>
          I build playful digital experiments like the{" "}
          <Link
            href="https://meteoropathic-website.danielzotti.it"
            target="_blank"
            rel="noopener noreferrer"
          >
            Meteoropathic Website
          </Link>
          , the{" "}
          <Link
            href="https://danielzotti.github.io/fake-3d-website-next"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fake 3D Website
          </Link>
          , and{" "}
          <Link href="https://slide-roulette.danielzotti.it" target="_blank" rel="noopener noreferrer">
            Slide Roulette
          </Link>
          .
        </>
      ),
      creativePodcasting: (
        <>
          I co-host{" "}
          <Link href="https://www.shiftatiditesta.it" target="_blank" rel="noopener noreferrer">
            Shiftati di Testa
          </Link>{" "}
          with Stefano, discussing tech, culture, and odd life questions.
        </>
      ),
      triesteClanfe: (
        <>
          <Link
            href="https://www.spiz.it/olimpiadi-dele-clanfe"
            target="_blank"
            rel="noopener noreferrer"
          >
            Olimpiade dele Clanfe
          </Link>{" "}
          is a historic and eccentric water-splashing and diving competition in
          Trieste, where the biggest splash and funniest sketch take the crown.
        </>
      ),
      triesteRampigada: (
        <>
          <Link href="https://www.spiz.it/rampigada-santa" target="_blank" rel="noopener noreferrer">
            Rampigada Santa
          </Link>{" "}
          is a grueling 2 km vertical uphill race in Trieste that I complete on
          foot, often handing out cold beers for moral support along the way.
        </>
      ),
      triesteCarnival: (
        <>
          I join{" "}
          <Link href="https://www.carnevaldemuja.com/" target="_blank" rel="noopener noreferrer">
            Muggia&#39;s traditional Carnival
          </Link>{" "}
          with satirical costumes inspired by current events, and I am also
          guilty of participating in pop-powered flashmobs in downtown Trieste.
        </>
      ),
      triesteInVento: (
        <>
          In 2017, I won the InVento Trieste competition by designing the city
          tourism logo, slogan <strong>&#34;We are inTRIESTEing&#34;</strong>,
          and promotional{" "}
          <Link
            href="https://www.youtube.com/watch?v=TNriqgg1a_Y"
            target="_blank"
            rel="noopener noreferrer"
          >
            video
          </Link>
          .
        </>
      ),
      eventsImprobora: (
        <>
          <Link href="https://improbora.improvvisamente.info" target="_blank" rel="noopener noreferrer">
            ImproBora
          </Link>{" "}
          is a theatre improvisation festival in Trieste that I&#39;ve
          co-organized since 2025: workshops led by international teachers,
          dinners in beautiful locations, amazing shows, with a touch of{" "}
          <Link
            href="https://dialetticon.blogspot.com/2011/01/morbin.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <em>&#34;morbin&#34;</em>
          </Link>
          .
        </>
      ),
      eventsCorporate: (
        <>
          I designed engaging event formats such as <strong>Fortigames</strong>{" "}
          (a multi-sport company tournament) and <strong>Fortitudex</strong> (an
          interactive Pokemon-style corporate game) for{" "}
          <Link href="https://fortitudegroup.it/" target="_blank" rel="noopener noreferrer">
            Fortitude Group
          </Link>
          .
        </>
      ),
      eventsSports: (
        <>
          After 20+ years of competitive soccer with{" "}
          <Link href="http://esperia.danielzotti.it" target="_blank" rel="noopener noreferrer">
            Esperia
          </Link>{" "}
          and a 2-year stint in table tennis, I now keep fit with walks through
          Trieste on my way to the office, brainstorming new ideas and thinking
          about life (and ice creams).
        </>
      ),
    },
  }[locale];

  const sections = [
    {
      act: t("act1"),
      title: t("stageHeading"),
      intro: t("stageSectionIntro"),
      accent: "stage",
      items: [
        {
          title: t("theatreImprovisation"),
          text: l.stageImprovisation,
          imageSrc: "/static/about-me/daniel-zotti-improv.jpg",
        },
        {
          title: t("standUpComedy"),
          text: l.stageStandup,
          imageSrc: "/static/about-me/daniel-zotti-stand-up-comedy6.jpg",
        },
        {
          title: t("murderMysteryDinners"),
          text: l.stageMurder,
          imageSrc: "/static/about-me/daniel-zotti-murder-mistery-dinner.jpg",
        },
        {
          title: t("airBandChampion"),
          text: l.stageAirBand,
          imageSrc: "/static/about-me/daniel-zotti-air-band2.jpg",
        },
      ],
    },
    {
      act: t("act2"),
      title: t("creativeLabHeading"),
      intro: t("creativeLabIntro"),
      accent: "code",
      items: [
        {
          title: t("musicFirstMindset"),
          text: t("musicFirstText"),
          imageSrc: "/static/about-me/daniel-zotti-music.jpg",
        },
        {
          title: t("videoProduction"),
          text: t("videoProductionText"),
          imageSrc: "/static/about-me/daniel-zotti-shorts.jpg",
        },
        {
          title: t("creativeCoding"),
          text: l.creativeCoding,
          imageSrc: "/static/about-me/daniel-zotti-creative-web-dev3.jpg",
        },
        {
          title: t("podcasting"),
          text: l.creativePodcasting,
          imageSrc: "/static/about-me/daniel-zotti-shiftati.jpg",
        },
      ],
    },
    {
      act: t("act3"),
      title: t("triestineHeartHeading"),
      intro: t("triestineHeartIntro"),
      accent: "hero",
      items: [
        {
          title: t("olimpiadeDelleClanfe"),
          text: l.triesteClanfe,
          imageSrc: "/static/about-me/daniel-zotti-olimpiade-dele-clanfe.jpg",
        },
        {
          title: t("rampigataSanta"),
          text: l.triesteRampigada,
          imageSrc: "/static/about-me/daniel-zotti-rampigada-santa.jpg",
        },
        {
          title: t("muggiaCarnival"),
          text: l.triesteCarnival,
          imageSrc: "/static/about-me/daniel-zotti-carnival3.jpg",
        },
        {
          title: t("inVento"),
          text: l.triesteInVento,
          imageSrc: "/static/about-me/daniel-zotti-intriesteing.jpg",
        },
      ],
    },
    {
      act: t("act4"),
      title: t("eventsHeading"),
      intro: t("eventsIntro"),
      accent: "stage",
      items: [
        {
          title: t("giochiSenzaSperanze"),
          text: (
            <>
              {locale === "it" ? (
                <>
                  Un torneo multisport goliardico annuale (dal basket al beer pong)
                  che ho fondato nel 2018 per celebrare i miei primi 10.000 giorni
                  di vita. Per chi se li ricorda, è una specie di{" "}
                  <a
                    href="https://it.wikipedia.org/wiki/Giochi_senza_frontiere"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Giochi Senza Frontiere
                  </a>
                  , ma con più birra e meno regole.
                </>
              ) : (
                <>
                  An annual goliardic multi-sport tournament (from basketball to
                  beer pong) that I founded in 2018 to celebrate my first 10,000
                  days of life. For those who remember it, it&apos;s kind of like{" "}
                  <a
                    href="https://en.wikipedia.org/wiki/Jeux_sans_fronti%C3%A8res"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Jeux sans frontières
                  </a>
                  , but with more beer and fewer rules.
                </>
              )}
            </>
          ),
          imageSrc: "/static/about-me/daniel-zotti-giochi-senza-speranze.jpg",
        },
        {
          title: t("improboraFestival"),
          text: l.eventsImprobora,
          imageSrc: "/static/about-me/daniel-zotti-improbora-2025.jpg",
        },
        {
          title: t("corporateTeamBuilding"),
          text: l.eventsCorporate,
          imageSrc: "/static/about-me/daniel-zotti-fortitude.jpg",
        },
        {
          title: t("sportsAndFitness"),
          text: l.eventsSports,
          imageSrc: "/static/about-me/daniel-zotti-esperia.jpg",
        },
      ],
    },
  ];

  return (
    <InternalPageLayout>
      <div className={styles.aboutPage}>
        {/* HERO SECTION */}
        <ScrollReveal direction="up">
          <header className={styles.hero}>
            <span className={styles.heroTag}>{t("heroTag")}</span>
            <h1 className={styles.heroTitle}>
              <GradientText gradient="hero">{t("aboutMeTitle")}</GradientText>
            </h1>
            <p className={styles.subtitle}>
              <strong>Daniel Zotti</strong>: {t("subtitle")}
            </p>
            <div className={styles.bioIntroBlock}>
              <p>{t("description1")}</p>
              <p>
                {t("description2Start")}
                <span className={styles.highlightBadge}>
                  {t("description2Bold")}
                </span>{" "}
                {t("description2End")}
              </p>
            </div>
            <div className={styles.quoteBlock}>
              <p className={styles.quote}>{t("quote")}</p>
            </div>
          </header>
        </ScrollReveal>

        {/* ACTS NARRATIVE SECTIONS */}
        {sections.map((sec, secIdx) => (
          <section key={sec.act} className={styles.actSection}>
            <ScrollReveal direction="up">
              <div className={styles.actHeader}>
                <span className={styles.actBadge}>{sec.act}</span>
                <h2 className={styles.actTitle}>{sec.title}</h2>
                <p className={styles.actIntro}>{sec.intro}</p>
              </div>
            </ScrollReveal>

            <div className={styles.cardGrid}>
              {sec.items.map((item, itemIdx) => (
                <ScrollReveal
                  key={item.title}
                  direction="up"
                  delayMs={itemIdx * 80}
                  className={styles.cardWrapper}
                >
                  <TiltCard maxTilt={5} className={styles.tiltCard}>
                    <article className={styles.card}>
                      <div className={styles.imageHolder}>
                        <Image
                          src={item.imageSrc}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 420px"
                          className={styles.cardImage}
                        />
                        <div className={styles.imageOverlay} />
                      </div>
                      <div className={styles.cardContent}>
                        <h3 className={styles.cardTitle}>{item.title}</h3>
                        <div className={styles.cardText}>{item.text}</div>
                      </div>
                    </article>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </InternalPageLayout>
  );
}
