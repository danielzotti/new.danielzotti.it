"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { isAprilsFool } from "../../../utils/aprils-fool";
import styles from "./aprils-fool.module.scss";

export const AprilsFool = () => {
  const t = useTranslations("aprilsFool");
  const [isActive, setIsActive] = useState<boolean>(isAprilsFool());
  const [isStyleActive, setIsStyleActive] = useState<boolean>(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const styleRef = useRef<HTMLStyleElement>(null);

  const toggleAprilsFool = () => {
    setIsActive((active) => !active);
  };

  useEffect(() => {
    if (!isAprilsFool()) {
      return;
    }
    if (wrapperRef.current) {
      wrapperRef.current.style.opacity = "1";
      wrapperRef.current.style.scale = "1";
      wrapperRef.current.style.pointerEvents = "all";
      setTimeout(() => {
        setIsStyleActive(true);
      }, 500);
    }
  }, [isActive, isStyleActive]);

  if (!isAprilsFool() && !isActive) {
    return null;
  }

  return (
    <>
      {isActive && (
        <>
          <div ref={wrapperRef} className={styles.wrapper}>
            <button className={styles.text} onClick={toggleAprilsFool}>
              <span className={styles.textMain}>{t("stopChaos")}</span>
              <span className={styles.textSub}>{t("flipBack")}</span>
            </button>
          </div>
          {isStyleActive && (
            <style
              ref={styleRef}
            >{`.page-content-container, .dz-navbar__items a, .dz-footer, .dz-home-banner, .dz-navbar, .dz-navbar-mobile-menu { rotate: 180deg; }`}</style>
          )}
        </>
      )}
    </>
  );
};
