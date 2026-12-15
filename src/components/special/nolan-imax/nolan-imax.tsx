"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const ROOT_CLASS = "nolan-imax-active";
const NOLAN_CODE = ["n", "o", "l", "a", "n"];
export const NOLAN_IMAX_ACTIVATE_EVENT = "nolan-imax:activate";
export const NOLAN_IMAX_DEACTIVATE_EVENT = "nolan-imax:deactivate";

const isEditableTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  const tagName = target.tagName;
  return (
    target.isContentEditable ||
    tagName === "INPUT" ||
    tagName === "TEXTAREA" ||
    tagName === "SELECT"
  );
};

const isNolanRoute = (pathname: string): boolean => {
  return pathname.toLowerCase().split("/").filter(Boolean).includes("nolan");
};

const hasNolanQuery = (
  searchParams: Pick<URLSearchParams, "has" | "values">,
): boolean => {
  if (searchParams.has("nolan")) {
    return true;
  }

  return [...searchParams.values()].some((value) =>
    value.toLowerCase().includes("nolan"),
  );
};

export const NolanImax = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsKey = searchParams.toString();
  const [isActive, setIsActive] = useState(false);
  const codeIndexRef = useRef(0);

  useEffect(() => {
    if (
      isNolanRoute(pathname) ||
      hasNolanQuery(new URLSearchParams(searchParamsKey))
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsActive(true);
    }
  }, [pathname, searchParamsKey]);

  useEffect(() => {
    const onActivate = () => {
      setIsActive(true);
    };

    const onDeactivate = () => {
      setIsActive(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || isEditableTarget(event.target)) {
        return;
      }

      const currentKey = event.key.toLowerCase();
      const expectedKey = NOLAN_CODE[codeIndexRef.current];

      if (currentKey === expectedKey) {
        codeIndexRef.current += 1;

        if (codeIndexRef.current >= NOLAN_CODE.length) {
          setIsActive((value) => !value);
          codeIndexRef.current = 0;
        }
        return;
      }

      codeIndexRef.current = currentKey === NOLAN_CODE[0] ? 1 : 0;
    };

    window.addEventListener(NOLAN_IMAX_ACTIVATE_EVENT, onActivate);
    window.addEventListener(NOLAN_IMAX_DEACTIVATE_EVENT, onDeactivate);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener(NOLAN_IMAX_ACTIVATE_EVENT, onActivate);
      window.removeEventListener(NOLAN_IMAX_DEACTIVATE_EVENT, onDeactivate);
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove(ROOT_CLASS);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle(ROOT_CLASS, isActive);
  }, [isActive]);

  return null;
};
