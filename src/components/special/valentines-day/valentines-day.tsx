"use client";

import { useEffect, useRef, useState } from "react";
import { DateTime } from "luxon";
import styles from "./valentines-day.module.scss";
import danielValentinesDay from "public/static/valentines-day/valentines-day.png";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { useTranslations } from "next-intl";

const isValentinesDay = (): boolean => {
  const month = DateTime.now().month;
  const day = DateTime.now().day;

  const valentinesMonth = 2;
  const valentinesDay = 14;

  return month === valentinesMonth && day === valentinesDay;
};

export const ValentinesDay = () => {
  const t = useTranslations("easterEggs.valentinesDay");
  const [isActive, setIsActive] = useState<boolean>(false);

  const toggleValentinesDay = () => {
    setIsActive((active) => !active);
  };

  useEffect(() => {
    if (!isValentinesDay()) {
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsActive(true);
  }, []);

  if (!isValentinesDay() && !isActive) {
    return null;
  }

  return (
    <>
      {isActive && (
        <>
          <FontAwesomeIcon icon={faHeart} className={styles.heartRight} />
          <FontAwesomeIcon icon={faHeart} className={styles.heartLeft} />
          <Image
            src={danielValentinesDay}
            alt={t("imageAlt")}
            className={styles.daniel}
            onClick={toggleValentinesDay}
          />
        </>
      )}
    </>
  );
};
