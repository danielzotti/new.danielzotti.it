"use client";

import { useEffect } from "react";
import { useState } from "react";
import { Button } from "src/shared/components/ui/button/button";
import {
  NOLAN_IMAX_ACTIVATE_EVENT,
  NOLAN_IMAX_DEACTIVATE_EVENT,
} from "src/components/special/nolan-imax/nolan-imax";
import styles from "./page.module.scss";

export const NolanActivator = ({
  activateText,
  deactivateText,
}: {
  activateText: string;
  deactivateText: string;
}) => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const onActivate = () => setIsActive(true);
    const onDeactivate = () => setIsActive(false);

    window.addEventListener(NOLAN_IMAX_ACTIVATE_EVENT, onActivate);
    window.addEventListener(NOLAN_IMAX_DEACTIVATE_EVENT, onDeactivate);

    return () => {
      window.removeEventListener(NOLAN_IMAX_ACTIVATE_EVENT, onActivate);
      window.removeEventListener(NOLAN_IMAX_DEACTIVATE_EVENT, onDeactivate);
    };
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event(NOLAN_IMAX_ACTIVATE_EVENT));
  }, []);

  return (
    <div className={styles.actions}>
      {isActive ? (
        <Button
          variant="secondary"
          onClick={() => {
            setIsActive(false);
            window.dispatchEvent(new Event(NOLAN_IMAX_DEACTIVATE_EVENT));
          }}
        >
          {deactivateText}
        </Button>
      ) : (
        <Button
          variant="secondary"
          onClick={() => {
            setIsActive(true);
            window.dispatchEvent(new Event(NOLAN_IMAX_ACTIVATE_EVENT));
          }}
        >
          {activateText}
        </Button>
      )}
    </div>
  );
};
