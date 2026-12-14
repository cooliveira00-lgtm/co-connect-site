import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE } from "@/lib/site";

interface Props { title: string; description: string; image?: string; noindex?: boolean }

export function Seo({ title, description, image = "/og-image.jpg", noindex }: Props) {
  const { pathname } = useLocation();
  const url = `${SITE.url}${pathname === "/" ? "" : pathname}`;
  const fullTitle = title.includes("C.O CONNECT") ? title : `${title} | C.O CONNECT`;
  const img = image.startsWith("http") ? image : `${SITE.url}${image}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  );
}
