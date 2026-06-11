import { buildFaviconSyncScript } from "@/lib/seo/favicon-sync";

/** Swaps light.svg / dark.svg on theme change (required for Firefox). */
export default function FaviconHeadScript() {
  return (
    <script
      id="theme-favicon-sync"
      dangerouslySetInnerHTML={{ __html: buildFaviconSyncScript() }}
    />
  );
}
