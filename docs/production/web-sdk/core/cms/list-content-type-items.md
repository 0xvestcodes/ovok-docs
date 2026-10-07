# List CMS content type items

Use this route to read published items from a custom content type defined in the Ovok Console, such as FAQs or store locations.

## Request

```text
GET /v1/public/cms/:contentTypeSlug/items
```

This route requires either a signed-in user for the named tenant or a CMS API key. Naming a tenant alone does not make a custom content type public.

```ts
const url = new URL(
  'https://api.sandbox.ovok.com/v1/public/cms/faq/items',
);
url.search = new URLSearchParams({
  tenant: tenantCode,
  environment: 'staging',
}).toString();

const response = await fetch(url, {
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
});

if (!response.ok) {
  throw new Error(`CMS request failed: ${response.status}`);
}

const page = await response.json();
renderFaqs(page.docs);
```

Use a signed-in session for client-side access. A CMS API key can read any tenant and must stay on a trusted server; never embed it in a browser or mobile app. The example's `tenantCode`, `accessToken`, and `renderFaqs()` are supplied by the application.

## Response and limitations

The response has a list envelope with `docs`, `totalDocs`, `totalPages`, `page`, and paging fields. Each item includes `contentType`, `title`, `slug`, `status`, and `data`. `data` contains the custom fields keyed by their configured field keys.

This route has no locale, page, limit, or sort support. It is not merged with shared content and returns at most 100 items. If the content needs localized fields, use a collection route that supports `locale` instead. Keep content types below 100 published items or split the content across multiple types.

An unknown content type can return an empty list rather than a route-not-found response. Validate the content type slug in the Console and handle an empty result as a valid response.

## Related guides

- [Ovok CMS overview](overview.md)
- [List CMS collection items](list-collection-items.md)
- [Official content type items reference](https://docs.ovok.com/cms/list-content-type-items)
