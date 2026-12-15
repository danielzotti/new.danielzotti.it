"use client";

import dynamic from "next/dynamic";

const Cookie = dynamic(() =>
  import("src/components/cookie/cookie").then((mod) => mod.Cookie),
);

const Nineties = dynamic(() =>
  import("src/components/nineties/nineties").then((mod) => mod.Nineties),
);

const Welcome = dynamic(() =>
  import("src/components/welcome/welcome").then((mod) => mod.Welcome),
);

const KonamiCrt = dynamic(() =>
  import("src/components/special/konami-crt/konami-crt").then(
    (mod) => mod.KonamiCrt,
  ),
);

export const RootClientExtras = ({
  cookiePolicyContent,
}: {
  cookiePolicyContent: string;
}) => {
  return (
    <>
      <Nineties />
      <Welcome />
      <KonamiCrt />
      <Cookie policyContent={cookiePolicyContent} />
    </>
  );
};
