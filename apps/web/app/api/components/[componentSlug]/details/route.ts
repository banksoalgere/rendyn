import { findCatalogueEntry } from '../../../../../lib/catalogue';
import { getComponentDetails } from '../../../../../lib/component-details';

export async function GET(_request: Request, { params }: {
  params: Promise<{ componentSlug: string }>;
}) {
  const component = findCatalogueEntry((await params).componentSlug);
  if (!component) return Response.json({ error: 'Component not found.' }, { status: 404 });

  return Response.json(getComponentDetails(component), {
    headers: { 'Cache-Control': 'public, max-age=300' },
  });
}
