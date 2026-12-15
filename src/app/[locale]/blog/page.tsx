import { getArticleMetadataList } from "src/utils/articles";
import styles from "./page.module.scss";
import { Teaser } from "src/components/teaser/teaser";
import { config } from "src/config";
import { Metadata } from "next";
import { localizePath } from "src/i18n";
import { buildMetadata } from "src/utils/metadata";
import { getTranslations } from "next-intl/server";
import { GradientText } from "src/components/gradient-text/gradient-text";
import { ScrollReveal } from "src/components/scroll-reveal/scroll-reveal";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return buildMetadata({
    title: config.pageTitle(t("title")),
    description: t("description"),
    path: config.urls.blog,
    locale: locale as "en" | "it",
  });
}

export const dynamic = "force-static";

export async function generateStaticParams() {
  return config.locales.supported.map((locale) => ({
    locale,
  }));
}

export default async function BlogPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "blog" });
  const articleMetadataList = getArticleMetadataList(
    locale as "en" | "it",
  ).sort((a, b) => (a.date > b.date ? -1 : 1));

  return (
    <div className={styles.blogContainer}>
      <ScrollReveal direction="up">
        <header className={styles.header}>
          <span className={styles.headerTag}>{t("headerTag")}</span>
          <h1 className={styles.title}>
            <GradientText gradient="hero">{t("title")}</GradientText>
          </h1>
          <p className={styles.description}>{t("description")}</p>
        </header>
      </ScrollReveal>

      <div className={styles.articlesGrid}>
        {articleMetadataList.map(
          ({ slug, title, description, date, tags }, index) => (
            <ScrollReveal
              key={slug}
              direction="up"
              delayMs={index * 60}
              className={styles.articleWrapper}
            >
              <Teaser
                title={title}
                url={localizePath(
                  `${config.urls.blog}/${slug}`,
                  locale as "en" | "it",
                )}
                tags={tags}
                date={date}
                description={description}
                readMoreLabel={t("readArticle")}
              />
            </ScrollReveal>
          ),
        )}
      </div>
    </div>
  );
}
