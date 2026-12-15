import { Footer } from "src/components/footer/footer";
import { HomerBanner } from "src/components/home-banner/home-banner";
import cvPreviewEn from "public/static/images/brand/danielzotti-cv-preview-en-small.webp";
import cvPreviewIt from "public/static/images/brand/danielzotti-cv-preview-it-small.webp";
import { config } from "src/config";
import { BlogSvgIcon } from "src/shared/components/ui/svg-icons/blog-svg-icon";
import { ProjectsSvgIcon } from "src/shared/components/ui/svg-icons/projects-svg-icon";
import { OpenSourceSvgIcon } from "src/shared/components/ui/svg-icons/open-source-svg-icon";
import styles from "./page.module.scss";
import Link from "next/link";
import {
  faCode,
  faBriefcase,
  faMasksTheater,
  faArrowRight,
  faDownload,
  faPodcast,
} from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faFacebook,
  faYoutube,
  faLinkedin,
  faGitlab,
  faGithub,
  faReact,
  faAngular,
  faVuejs,
  faJs,
  faCss3Alt,
  faNodeJs,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { HomeSectionTeaser } from "src/components/home-section-teaser/home-section-teaser";
import Image from "next/image";
import { HomeSocialLink } from "src/components/home-social-link/home-social-link";
import { HomeThemeSelectorLazy } from "src/components/home-theme-selector-lazy/home-theme-selector-lazy";
import { Metadata } from "next";
import { buildMetadata } from "src/utils/metadata";
import { getTranslations } from "next-intl/server";
import { localizePath } from "src/i18n";
import { ScrollReveal } from "src/components/scroll-reveal/scroll-reveal";
import { TiltCard } from "src/components/tilt-card/tilt-card";
import { GradientText } from "src/components/gradient-text/gradient-text";
import { AmbientSpotlight } from "src/components/ambient-spotlight/ambient-spotlight";
import { MarqueeTicker } from "src/components/marquee-ticker/marquee-ticker";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "homePage" });
  return buildMetadata({
    title: config.title,
    description: t("metaDescription"),
    path: "/",
    locale: locale as "en" | "it",
  });
}

export const dynamic = "force-static";

export async function generateStaticParams() {
  return config.locales.supported.map((locale) => ({
    locale,
  }));
}

export default async function Home(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "homePage" });

  const bioCreative = t.rich("bioCreative", {
    i: (chunks) => <em>{chunks}</em>,
    b: (chunks) => <strong>{chunks}</strong>,
    krazydev: (chunks) => (
      <Link
        href="https://krazydev.it"
        target="_blank"
        rel="noopener noreferrer"
      >
        {chunks}
      </Link>
    ),
  });

  const bioCareer = t.rich("bioCareer");

  const bioBitrock = t.rich("bioBitrock", {
    bitrock: (chunks) => (
      <Link href="https://bitrock.it" target="_blank" rel="noopener noreferrer">
        {chunks}
      </Link>
    ),
  });

  const bioStage = t.rich("bioStage", {
    improvvisamente: (chunks) => (
      <Link
        href="https://www.improvvisamente.info"
        target="_blank"
        rel="noopener noreferrer"
      >
        {chunks}
      </Link>
    ),
    indiziosi: (chunks) => (
      <Link
        href="https://www.indiziosi.it/"
        target="_blank"
        rel="noopener noreferrer"
      >
        {chunks}
      </Link>
    ),
    ginComici: (chunks) => (
      <Link
        href="https://gincomici.it"
        target="_blank"
        rel="noopener noreferrer"
      >
        {chunks}
      </Link>
    ),
  });

  const bioPodcast = t.rich("bioPodcast", {
    stefano: (chunks) => (
      <Link
        href="https://www.linkedin.com/in/stefano-bruno"
        target="_blank"
        rel="noopener noreferrer"
      >
        {chunks}
      </Link>
    ),
    shiftati: (chunks) => (
      <Link
        href="https://shiftatiditesta.it"
        target="_blank"
        rel="noopener noreferrer"
      >
        {chunks}
      </Link>
    ),
  });

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${config.baseUrl}/#person`,
    name: "Daniel Zotti",
    url: config.baseUrl,
    image: config.websiteImage.url,
    description: config.description,
    jobTitle:
      "Creative Web Developer, Professor and Computer Engineer by day. Improviser and Stand-up Comedian by night",
    worksFor: {
      "@type": "Organization",
      name: "Bitrock",
      url: "https://bitrock.it",
    },
    sameAs: [
      config.social.instagram.url,
      config.social.linkedin.url,
      config.social.facebook.url,
      config.social.youtube.url,
      config.social.gitlab.url,
      config.social.github.url,
      config.social.twitter.url,
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Daniel Zotti | Creative Web developer",
    url: config.baseUrl,
    author: {
      "@type": "Person",
      "@id": `${config.baseUrl}/#person`,
      name: personJsonLd.name,
    },
    description: config.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <div className={styles.pageContainer}>
        {/* Subtle Ambient Mouse Spotlight */}
        <AmbientSpotlight />

        {/* <Navbar /> */}

        <HomerBanner />

        {/* Cinematic Infinite Marquee */}
        <MarqueeTicker />

        <div
          className={`dz-home__content ${styles.contentContainer} page-content-container`}
        >
          {/* SECTION: WHO AM I — THE SPLIT PERSONALITY */}
          <section id="who-am-i" className={styles.splitSection}>
            <ScrollReveal direction="up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionTag}>{t("splitTag")}</span>
                <h2 className={styles.splitHeading}>
                  {t("whoAmI")}{" "}
                  <GradientText gradient="hero">{t("whoAmIName")}</GradientText>
                  {t("whoAmIQuestion")}
                </h2>
              </div>
            </ScrollReveal>

            <div className={styles.splitColumns}>
              {/* LEFT COLUMN: CODE & TECH */}
              <ScrollReveal
                direction="left"
                delayMs={100}
                className={styles.splitColumn}
              >
                <div className={`${styles.splitCard} ${styles.splitCardCode}`}>
                  <div className={styles.cardHeader}>
                    <div className={styles.cardHeaderIcon}>
                      <FontAwesomeIcon icon={faCode} />
                    </div>
                    <div>
                      <span className={styles.cardRoleTag}>{t("byDay")}</span>
                      <h3 className={styles.cardTitle}>{t("byDayTitle")}</h3>
                    </div>
                  </div>

                  <p className={styles.cardBodyText}>
                    {t("bioIntro")} {bioCreative}
                  </p>

                  <div className={styles.infoBox}>
                    <FontAwesomeIcon
                      icon={faBriefcase}
                      className={styles.infoBoxIcon}
                    />
                    <div>
                      <p>{bioCareer}</p>
                      <p>{bioBitrock}</p>
                    </div>
                  </div>

                  {/* Tech stack orbit badges */}
                  <div className={styles.techStack}>
                    <span className={styles.techStackLabel}>
                      {t("bioCode")}
                    </span>
                    <div className={styles.techPills}>
                      <span className={styles.techPill}>
                        <FontAwesomeIcon
                          icon={faJs}
                          style={{ color: "#F0DB4F" }}
                        />
                        <span>JavaScript / TypeScript</span>
                      </span>
                      <span className={styles.techPill}>
                        <FontAwesomeIcon
                          icon={faCss3Alt}
                          style={{ color: "#2965f1" }}
                        />
                        <span>CSS3 / SCSS</span>
                      </span>
                      <span className={styles.techPill}>
                        <FontAwesomeIcon
                          icon={faAngular}
                          style={{ color: "#DD1B16" }}
                        />
                        <span>Angular</span>
                      </span>
                      <span className={styles.techPill}>
                        <FontAwesomeIcon
                          icon={faReact}
                          style={{ color: "#61DBFB" }}
                        />
                        <span>React / Next.js</span>
                      </span>
                      <span className={styles.techPill}>
                        <FontAwesomeIcon
                          icon={faVuejs}
                          style={{ color: "#41B883" }}
                        />
                        <span>Vue</span>
                      </span>
                      <span className={styles.techPill}>
                        <FontAwesomeIcon
                          icon={faNodeJs}
                          style={{ color: "#41B883" }}
                        />
                        <span>NodeJs</span>
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* RIGHT COLUMN: STAGE & CREATIVITY */}
              <ScrollReveal
                direction="right"
                delayMs={200}
                className={styles.splitColumn}
              >
                <div className={`${styles.splitCard} ${styles.splitCardStage}`}>
                  <div className={styles.cardHeader}>
                    <div
                      className={`${styles.cardHeaderIcon} ${styles.iconStage}`}
                    >
                      <FontAwesomeIcon icon={faMasksTheater} />
                    </div>
                    <div>
                      <span
                        className={`${styles.cardRoleTag} ${styles.tagStage}`}
                      >
                        {t("byNight")}
                      </span>
                      <h3 className={styles.cardTitle}>{t("byNightTitle")}</h3>
                    </div>
                  </div>

                  <p className={styles.cardBodyText}>{bioStage}</p>

                  <div className={`${styles.infoBox} ${styles.infoBoxStage}`}>
                    <FontAwesomeIcon
                      icon={faPodcast}
                      className={styles.infoBoxIcon}
                    />
                    <div>
                      <p>{bioPodcast}</p>
                    </div>
                  </div>

                  <div className={styles.aboutCtaBox}>
                    <p className={styles.spareTimeText}>
                      {t("spareTime")}{" "}
                      <em>
                        <strong>{t("aLot")}</strong>
                      </em>{" "}
                      🤯 {t("spareTimeEnd")}{" "}
                      <Link
                        href={localizePath("/about-me", locale as "en" | "it")}
                        className={styles.aboutMeLink}
                      >
                        <span>{t("dedicatedPage")}</span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* SECTION: BENTO GRID EXPLORE */}
          <section className={styles.exploreSection}>
            <ScrollReveal direction="up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionTag}>{t("bentoTag")}</span>
                <h2 className={styles.sectionTitle}>{t("sectionsTitle")}</h2>
              </div>
            </ScrollReveal>

            <div className={`dz-home__section-list ${styles.bentoGrid}`}>
              <ScrollReveal
                direction="up"
                delayMs={100}
                className={styles.bentoItem}
              >
                <HomeSectionTeaser
                  icon={<BlogSvgIcon />}
                  title={t("blog")}
                  subtitle={t("blogSubtitle")}
                  path={config.urls.blog}
                  index="01"
                />
              </ScrollReveal>

              <ScrollReveal
                direction="up"
                delayMs={200}
                className={styles.bentoItem}
              >
                <HomeSectionTeaser
                  icon={<ProjectsSvgIcon />}
                  title={t("projects")}
                  subtitle={t("projectsSubtitle")}
                  path={config.urls.projects}
                  index="02"
                />
              </ScrollReveal>

              <ScrollReveal
                direction="up"
                delayMs={300}
                className={styles.bentoItem}
              >
                <HomeSectionTeaser
                  icon={<OpenSourceSvgIcon />}
                  title={t("openSource")}
                  subtitle={t("openSourceSubtitle")}
                  path={config.urls.openSource}
                  index="03"
                />
              </ScrollReveal>
            </div>
          </section>

          {/* SECTION: CV DOWNLOAD */}
          <section className={styles.cvSection}>
            <ScrollReveal direction="up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionTag}>{t("cvTag")}</span>
                <h2 className={styles.sectionTitle}>{t("cvTitle")}</h2>
              </div>
            </ScrollReveal>

            <div className={styles.cvGrid}>
              <ScrollReveal
                direction="left"
                delayMs={100}
                className={styles.cvCardWrapper}
              >
                <TiltCard maxTilt={8} className={styles.cvTilt}>
                  <Link
                    className={`dz-home__cv ${styles.cvCard}`}
                    href={config.assetsUrl.cv.english}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className={styles.cvBadge}>{t("cvUpdated")}</span>
                    <div className={styles.cvImageHolder}>
                      <Image
                        src={cvPreviewEn}
                        alt="Daniel Zotti English CV"
                        width={326}
                        height={461}
                        className={styles.cvImage}
                        sizes="(max-width: 768px) 45vw, 326px"
                      />
                      <div className={styles.cvOverlay}>
                        <FontAwesomeIcon
                          icon={faDownload}
                          className={styles.downloadIcon}
                        />
                        <span>Download PDF</span>
                      </div>
                    </div>
                    <div className={styles.cvLabelRow}>
                      <span className={styles.flagIcon}>🇬🇧</span>
                      <span className={styles.cvLabelText}>
                        {t("cvEnLabel")}
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delayMs={200}
                className={styles.cvCardWrapper}
              >
                <TiltCard maxTilt={8} className={styles.cvTilt}>
                  <Link
                    className={`dz-home__cv ${styles.cvCard}`}
                    href={config.assetsUrl.cv.italian}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className={styles.cvBadge}>{t("cvUpdated")}</span>
                    <div className={styles.cvImageHolder}>
                      <Image
                        src={cvPreviewIt}
                        alt="Daniel Zotti Curriculum Vitae Italiano"
                        width={326}
                        height={461}
                        className={styles.cvImage}
                        sizes="(max-width: 768px) 45vw, 326px"
                      />
                      <div className={styles.cvOverlay}>
                        <FontAwesomeIcon
                          icon={faDownload}
                          className={styles.downloadIcon}
                        />
                        <span>Scarica PDF</span>
                      </div>
                    </div>
                    <div className={styles.cvLabelRow}>
                      <span className={styles.flagIcon}>🇮🇹</span>
                      <span className={styles.cvLabelText}>
                        {t("cvItLabel")}
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </ScrollReveal>
            </div>
          </section>

          {/* SECTION: SOCIAL NETWORKS (STALKING) */}
          <section className={styles.stalkingSection}>
            <ScrollReveal direction="up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionTag}>{t("socialTag")}</span>
                <h2 className={styles.sectionTitle}>{t("socialTitle")}</h2>
              </div>
            </ScrollReveal>

            <div className={styles.stalkingGrid}>
              <HomeSocialLink
                icon={faGithub}
                name={config.social.github.name}
                url={config.social.github.url}
              />
              <HomeSocialLink
                icon={faLinkedin}
                name={config.social.linkedin.name}
                url={config.social.linkedin.url}
              />
              <HomeSocialLink
                icon={faInstagram}
                name={config.social.instagram.name}
                url={config.social.instagram.url}
              />
              <HomeSocialLink
                icon={faYoutube}
                name={config.social.youtube.name}
                url={config.social.youtube.url}
              />
              <HomeSocialLink
                icon={faGitlab}
                name={config.social.gitlab.name}
                url={config.social.gitlab.url}
              />
              <HomeSocialLink
                icon={faFacebook}
                name={config.social.facebook.name}
                url={config.social.facebook.url}
              />
            </div>
          </section>

          {/* SECTION: THEME SELECTOR */}
          <section className={styles.themeSection}>
            <ScrollReveal direction="up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionTag}>{t("themeTag")}</span>
                <h2 className={styles.sectionTitle}>{t("themeTitle")}</h2>
                <p className={styles.themeSubtitle}>
                  {t("themeText")} <small>{t("themeSmall")}</small>
                </p>
              </div>
              <div className={styles.themeBox}>
                <HomeThemeSelectorLazy />
              </div>
            </ScrollReveal>
          </section>
        </div>
      </div>

      <Footer />
    </>
  );
}
