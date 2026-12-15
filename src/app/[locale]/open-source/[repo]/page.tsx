import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowUpRightFromSquare,
  faCalendar,
  faTags,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { BackButton } from "src/components/back-button/back-button";
import { Markdown } from "src/components/markdown/markdown";
import { config } from "src/config";
import { buildMetadata } from "src/utils/metadata";
import { toFormattedDate, toFormattedDateTime } from "src/utils/date";
import { getTranslations } from "next-intl/server";
import { getOpenSourceRepoCard } from "src/utils/open-source";
import { localizePath } from "src/i18n";
import styles from "./page.module.scss";

export const dynamic = "force-static";

export async function generateMetadata(props: {
  params: Promise<{ repo: string; locale: string }>;
}): Promise<Metadata> {
  const params = await props.params;

  const { repo, locale } = params;
  const t = await getTranslations({ locale, namespace: "openSource" });

  const repoData = getOpenSourceRepoCard(repo);
  if (!repoData) {
    return {};
  }

  return buildMetadata({
    title: config.pageTitle(repoData.name || t("title")),
    description: repoData.description || undefined,
    path: `/open-source/${repo}`,
    locale: locale as "en" | "it",
  });
}

export async function generateStaticParams() {
  return config.github.selectedRepos.flatMap(({ slug }) => [
    { repo: slug, locale: "en" },
    { repo: slug, locale: "it" },
  ]);
}

export default async function RepoPage(props: {
  params: Promise<{ repo: string; locale: string }>;
}) {
  const params = await props.params;
  const t = await getTranslations({
    locale: params.locale,
    namespace: "openSourceRepo",
  });
  const tOpenSource = await getTranslations({
    locale: params.locale,
    namespace: "openSource",
  });

  const repo = getOpenSourceRepoCard(params.repo);

  if (!repo) {
    return notFound();
  }

  const repoUrl = `${config.baseUrl}${localizePath(`/open-source/${params.repo}`, params.locale as "en" | "it")}`;

  const softwareSourceCodeJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: repo.name,
    description: repo.description,
    url: repoUrl,
    codeRepository: repo.html_url,
    author: {
      "@type": "Person",
      "@id": `${config.baseUrl}/#person`,
      name: "Daniel Zotti",
    },
    dateCreated: repo.created_at,
    dateModified: repo.updated_at,
    keywords: repo.topics?.length ? repo.topics.join(", ") : undefined,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: params.locale === "en" ? "Home" : "Home",
        item: `${config.baseUrl}${localizePath("/", params.locale as "en" | "it")}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tOpenSource("title"),
        item: `${config.baseUrl}${localizePath(config.urls.openSource, params.locale as "en" | "it")}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: repo.name,
        item: repoUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSourceCodeJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BackButton path={config.urls.openSource} text={tOpenSource("title")} />
      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          {!repo.readme && (
            <>
              <h1>{repo.name}</h1>
              <p>{repo.description}</p>
              {repo.updated_at && (
                <p>
                  {t("updatedAt")}{" "}
                  <strong>
                    {toFormattedDateTime(
                      repo.updated_at,
                      params.locale as "en" | "it",
                    )}
                  </strong>
                </p>
              )}
            </>
          )}
          {!!repo.readme && (
            <>
              <div className={styles.repoName}>{repo.name}</div>
              <div className={styles.readme}>
                <Markdown className={styles.content}>{repo.readme}</Markdown>
              </div>
            </>
          )}
        </div>
        <div className={styles.metadata}>
          {repo.created_at && (
            <p>
              <FontAwesomeIcon icon={faCalendar} aria-label="Created date" />{" "}
              {toFormattedDate(repo.created_at, params.locale as "en" | "it")}
            </p>
          )}
          {repo.homepage && (
            <p>
              <Link href={repo.homepage} target="_blank">
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  aria-label="Opens homepage in new window"
                />{" "}
                {t("homepage")}
              </Link>
            </p>
          )}
          {repo.html_url && (
            <p>
              <Link href={repo.html_url} target="_blank">
                <FontAwesomeIcon
                  icon={faGithub}
                  aria-label="GitHub repository link"
                />{" "}
                GitHub
              </Link>
            </p>
          )}
          {!!repo.readme && <p>{repo.description}</p>}
          {repo.topics && repo.topics.length > 0 && (
            <p className={styles.topics}>
              <FontAwesomeIcon icon={faTags} aria-label="Topics" />
              &nbsp;{repo.topics.join(", ")}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
