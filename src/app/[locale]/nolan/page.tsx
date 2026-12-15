import styles from "./page.module.scss";
import { InternalPageLayout } from "src/shared/layouts/internal-page-layout/internal-page-layout";
import { NolanActivator } from "./nolan-activator";
import { getTranslations } from "next-intl/server";

export const dynamic = "force-static";

export default async function NolanPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: "nolan" });

  return (
    <InternalPageLayout>
      <h1>{t("heading")}</h1>
      <div className={styles.nolan}>🎬</div>
      <div className={styles.nolanText}>
        <h3>{t("message")}</h3>
      </div>
      <NolanActivator
        activateText={t("activate_imax")}
        deactivateText={t("deactivate_imax")}
      />
    </InternalPageLayout>
  );
}
