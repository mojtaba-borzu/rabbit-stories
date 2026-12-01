# Burrow Orbit

An English-language illustrated fiction journal by Mojtaba Borzu. Six rabbits operate a carrot farm in space. Each story follows a concrete small-company problem from incident to consequence to a change in working practice.

The landing page features the greenhouse story and lists the entire library. Categories group stories around trust, ownership and workload. Each story has a permanent URL, an illustration and a link to a related story. The theme control remembers the reader’s light or dark preference.

## Publishing a story

Agree on the day's workplace problem with the author. Write an original scene, verify any details attributed to a real event, and distinguish fictional adaptations from reported events. Add the story and its category to app/stories.json and a corresponding orbital illustration to public. Keep the URL slug stable after publication.

## Development

Run npm ci and npm run dev. Run npm run build to generate the static site in out.
Append each new story to app/stories.json with publishedAt set to its ISO publication date. The landing page and categories show the newest stories first. Earlier undated entries use reverse insertion order.
Write each English story, title and teaser in clear everyday English. Keep the full story, scenes, dialogue, details and natural pace. Plain English is a vocabulary preference, not a request to shorten or summarize. Explain necessary AI or business terms in familiar words.
