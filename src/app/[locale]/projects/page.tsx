import { config } from "src/config";
import { InternalPageLayout } from "src/shared/layouts/internal-page-layout/internal-page-layout";
import styles from "./page.module.scss";
import { Teaser } from "src/components/teaser/teaser";
import { Metadata } from "next";
import { buildMetadata } from "src/utils/metadata";
import { localizePath } from "src/i18n";
import { getTranslations } from "next-intl/server";
import { GradientText } from "src/components/gradient-text/gradient-text";
import { ScrollReveal } from "src/components/scroll-reveal/scroll-reveal";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return buildMetadata({
    title: config.pageTitle(t("title")),
    description: t("description"),
    path: config.urls.projects,
    locale: locale as "en" | "it",
  });
}

export const dynamic = "force-static";

export async function generateStaticParams() {
  return config.locales.supported.map((locale) => ({
    locale,
  }));
}

export default async function ProjectsPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "projects" });
  const teaserTitles = await getTranslations({
    locale,
    namespace: "projects.teaserTitles",
  });
  const teasers = await getTranslations({
    locale,
    namespace: "projects.teaserDescriptions",
  });

  const projectsUrl = `${config.baseUrl}${localizePath(config.urls.projects, locale as "en" | "it")}`;

  const projectsCollectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("title"),
    description: t("description"),
    url: projectsUrl,
    mainEntityOfPage: projectsUrl,
    inLanguage: locale,
    author: {
      "@type": "Person",
      "@id": `${config.baseUrl}/#person`,
      name: "Daniel Zotti",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${config.baseUrl}${localizePath("/", locale as "en" | "it")}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t("title"),
        item: projectsUrl,
      },
    ],
  };

  const projectItems = [
    {
      title: teaserTitles("fatturaElettronicaViewerPdf"),
      description: teasers("fatturaElettronicaViewerPdf"),
      url: "https://fattura-elettronica-viewer.zotti.dev",
      tags: ["chrome-extension", "vibe-coding"],
      target: "_blank" as const,
      date: "2026-09-02",
      isFeatured: true,
    },
    {
      title: teaserTitles("asciiSmuggler"),
      url: localizePath(
        `${config.urls.projects}/ascii-smuggler`,
        locale as "en" | "it",
      ),
      tags: ["tools", "security", "unicode"],
      date: "2026-06-10",
      description: teasers("asciiSmuggler"),
      target: "_self" as const,
      isFeatured: true,
    },
    {
      title: teaserTitles("tabuu"),
      description: teasers("tabuu"),
      url: "https://tabuu.zotti.dev",
      tags: ["website", "nextjs", "game", "vibe-coding"],
      target: "_blank" as const,
      date: "2026-02-27",
    },
    {
      title: teaserTitles("singHit"),
      description: teasers("singHit"),
      url: "https://sing-hit.zotti.dev",
      tags: ["website", "nextjs", "game", "vibe-coding"],
      target: "_blank" as const,
      date: "2025-12-10",
    },
    {
      title: teaserTitles("infinitris"),
      description: teasers("infinitris"),
      url: "https://infinitris.zotti.dev",
      tags: ["website", "nextjs", "game", "vibe-coding"],
      target: "_blank" as const,
      date: "2025-12-10",
    },
    {
      title: teaserTitles("improWord"),
      description: teasers("improWord"),
      url: "https://impro-word.zotti.dev",
      tags: ["website", "nextjs", "tool", "vibe-coding"],
      target: "_blank" as const,
      date: "2026-03-10",
    },
    {
      title: teaserTitles("slideRoulette"),
      description: teasers("slideRoulette"),
      url: "https://slide-roulette.danielzotti.it",
      tags: ["website", "qwik", "game"],
      target: "_blank" as const,
      date: "2024-05-03",
    },
    {
      title: teaserTitles("fake3d"),
      description: teasers("fake3d"),
      url: "https://danielzotti.github.io/fake-3d-website-next",
      tags: ["website", "3d", "nextjs"],
      target: "_blank" as const,
      date: "2024-03-15",
      isFeatured: true,
    },
    {
      title: teaserTitles("qrCodeGenerator"),
      url: localizePath(
        `${config.urls.projects}/qr-code-generator`,
        locale as "en" | "it",
      ),
      tags: ["tools", "svg"],
      date: "2023-05-12",
      description: teasers("qrCodeGenerator"),
      target: "_self" as const,
    },
    {
      title: teaserTitles("ambigram"),
      url: localizePath(
        `${config.urls.projects}/ambigram`,
        locale as "en" | "it",
      ),
      tags: ["graphic", "svg", "animation"],
      date: "2023-04-13",
      description: teasers("ambigram"),
      target: "_self" as const,
    },
    {
      title: teaserTitles("wedding"),
      description: teasers("wedding"),
      url: "http:///matrimonio.danielzotti.it",
      tags: ["website", "angular"],
      target: "_blank" as const,
      date: "2017-09-20",
    },
    {
      title: teaserTitles("blinking"),
      url: "http://projects.danielzotti.it/blinking",
      description: teasers("blinking"),
      tags: ["website", "parallax", "3D"],
      target: "_blank" as const,
      date: "2014-06-20",
    },
    {
      title: teaserTitles("techBlackboard"),
      url: "http://projects.danielzotti.it/lavagna-tecnologica",
      description: teasers("techBlackboard"),
      tags: ["website", "angularjs", "funny"],
      target: "_blank" as const,
      date: "2010-11-01",
    },
    {
      title: teaserTitles("days11111"),
      description: teasers("days11111"),
      url: "http://projects.danielzotti.it/undicimilacentoundici",
      tags: ["website", "angularjs", "countdown"],
      target: "_blank" as const,
    },
    {
      title: teaserTitles("christmasAperitif"),
      description: teasers("christmasAperitif"),
      url: "http://projects.danielzotti.it/aperitivoine3-natale",
      tags: ["website", "angularjs", "countdown"],
      target: "_blank" as const,
    },
    {
      title: teaserTitles("carnivalAperitif"),
      description: teasers("carnivalAperitif"),
      url: "http://projects.danielzotti.it/aperitivoine3-carnevale",
      tags: ["website", "angularjs", "countdown"],
      target: "_blank" as const,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsCollectionJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <InternalPageLayout>
        <div className={styles.projectsPage}>
          <ScrollReveal direction="up">
            <header className={styles.header}>
              <span className={styles.headerTag}>{t("headerTag")}</span>
              <h1 className={styles.title}>
                <GradientText gradient="hero">{t("title")}</GradientText>
              </h1>
              <p className={styles.description}>{t("description")}</p>
            </header>
          </ScrollReveal>

          <div className={styles.projectsGrid}>
            {projectItems.map((item, index) => (
              <ScrollReveal
                key={item.title}
                direction="up"
                delayMs={index * 50}
                className={
                  item.isFeatured
                    ? styles.featuredWrapper
                    : styles.projectWrapper
                }
              >
                <Teaser
                  title={item.title}
                  description={item.description}
                  url={item.url}
                  tags={item.tags}
                  target={item.target}
                  date={item.date}
                  isFeatured={item.isFeatured}
                  featuredBadgeLabel={
                    item.isFeatured ? t("featuredProject") : undefined
                  }
                  readMoreLabel={t("viewProject")}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </InternalPageLayout>
    </>
  );
}
