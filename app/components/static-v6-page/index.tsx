import { readStaticPage } from '@/utils/static-page';
import StaticV6Scripts from './StaticV6Scripts';

interface StaticV6PageProps {
  /** Static HTML fragment that supplies the approved UI for the current route. */
  fileName: string;
  /** Unique prefix that prevents inline script identifiers colliding across routes. */
  scriptIdPrefix: string;
}

/**
 * Mounts an approved v6 static HTML fragment inside an App Router page while
 * running its browser interaction scripts after hydration.
 */
export default async function StaticV6Page({
  fileName,
  scriptIdPrefix,
}: StaticV6PageProps) {
  /** Source fragment after asset references and internal links are normalized. */
  const html = await readStaticPage(fileName);
  /** Interaction scripts retained for layout, scroll sequences, and navigation behavior. */
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map(
    (match) => match[1],
  );
  /** Markup rendered separately from scripts so interactions start after hydration. */
  const body = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: body }} />
      <StaticV6Scripts
        key={scriptIdPrefix}
        scripts={scripts}
        scriptIdPrefix={scriptIdPrefix}
      />
    </>
  );
}
