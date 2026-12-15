import { DateTime } from "luxon";
import React from "react";
import { config } from "src/config";
import { getOpenSourceRepoCards } from "src/utils/open-source";
import styles from "./page.module.scss";
import { Teaser } from "src/components/teaser/teaser";
import { Metadata } from "next";
import { buildMetadata } from "src/utils/metadata";
import { localizePath } from "src/i18n";
import { getTranslations } from "next-intl/server";
import { GradientText } from "src/components/gradient-text/gradient-text";
import { ScrollReveal } from "src/components/scroll-reveal/scroll-reveal";

export const dynamic = "force-static";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "openSource" });
  return buildMetadata({
    title: config.pageTitle(t("title")),
    description: t("description"),
    path: config.urls.openSource,
    locale: locale as "en" | "it",
  });
}

export async function generateStaticParams() {
  return config.locales.supported.map((locale) => ({
    locale,
  }));
}

export default async function OpenSourcePage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "openSource" });
  const selectedRepos = getOpenSourceRepoCards();
  const sortedRepos = [...selectedRepos].sort(
    (a, b) =>
      DateTime.fromISO(b.created_at ?? "").toMillis() -
      DateTime.fromISO(a.created_at ?? "").toMillis(),
  );

  const openSourceUrl = `${config.baseUrl}${localizePath(config.urls.openSource, locale as "en" | "it")}`;

  const openSourceCollectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("title"),
    description: t("description"),
    url: openSourceUrl,
    mainEntityOfPage: openSourceUrl,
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
        item: openSourceUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(openSourceCollectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className={styles.openSourcePage}>
        <ScrollReveal direction="up">
          <header className={styles.header}>
            <span className={styles.headerTag}>{t("headerTag")}</span>
            <h1 className={styles.title}>
              <GradientText gradient="hero">{t("title")}</GradientText>
            </h1>
            <p className={styles.description}>{t("description")}</p>
          </header>
        </ScrollReveal>

        <div className={styles.reposGrid}>
          {sortedRepos.map((repo, index) => (
            <ScrollReveal
              key={repo.name}
              direction="up"
              delayMs={index * 50}
              className={styles.repoWrapper}
            >
              <Teaser
                title={repo.humanName}
                url={localizePath(
                  `${config.urls.openSource}/${repo.slug}`,
                  locale as "en" | "it",
                )}
                tags={repo.topics}
                description={repo.description ?? undefined}
                date={repo.created_at ?? undefined}
                readMoreLabel={t("viewRepo")}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </>
  );
}
