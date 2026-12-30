import { release } from '../lib/release';
import { catalog } from '../lib/skill-coverage.mjs';

// The landing and peqa.ai use the same snapshot. No HTML, commands or external URLs.
export function GET() {
	return Response.json(catalog(release));
}
