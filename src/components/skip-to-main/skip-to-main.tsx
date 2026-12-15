"use client";

import React from "react";
import styles from "./skip-to-main.module.scss";

export const SkipToMain = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  const handleFocus = () => {
    setIsVisible(true);
  };

  const handleBlur = () => {
    setIsVisible(false);
  };

  return (
    <a
      href="#main-content"
      className={styles.skipLink}
      data-visible={isVisible}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      Skip to main content
    </a>
  );
};
