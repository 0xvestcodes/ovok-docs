# Ovok CMS

Ovok CMS stores published app content that does not belong in a FHIR resource, such as legal pages, interface translations, release notes, and content types defined in the Ovok Console. Authors manage content in the Console; applications read published content through the CMS API.

Use `getCmsDocument()` to fetch one document, `listCmsDocuments()` to list a collection, and the focused helpers `getLegalPage()`, `listReleaseNotes()`, and `getTranslations()` for common content. React applications can use the matching hooks, including `useTranslations()`; see [Use Ovok CMS with i18next](use-cms-with-i18next.md).

## Before reading content

1. Enable CMS for the project in the [Ovok Console](https://docs.ovok.com/cms#enable-the-cms).
2. Get the project's [tenant code](https://docs.ovok.com/authentication#find-your-tenant-code).
3. Publish the content in the same environment the app reads: `dev`, `staging`, or `prod`.

Each environment has separate content. The sandbox API defaults to `staging`; specify `environment` explicitly when the app needs `dev` or `prod` content. See [tenants and environments](https://docs.ovok.com/cms#tenants-and-environments).

## Available content

| Content | Use |
| --- | --- |
| `legal-pages` | Localized terms, privacy notices, and similar pages. |
| `translations` | UI strings grouped by feature or screen. See [Use Ovok CMS with i18next](use-cms-with-i18next.md). |
| `release-notes` | Published release notes with tags and a publication date. |
| Custom content types | Structured items defined for the project in the Console. |

`legal-pages` and `translations` are open to public reads by default. An operator can change which collections are open. Release notes and custom content types require a signed-in user for the same tenant or a CMS API key. A CMS API key can read any tenant's published content, so keep it on a trusted server and never include it in a browser bundle.

## Read routes

Use the route that matches the content you need:

- [List items from a collection](list-collection-items.md), such as legal pages or release notes.
- [Get one collection item by slug](get-collection-item.md), such as a terms page.
- [Display legal pages](legal-pages.md), including localized terms and privacy content.
- [Display release notes](release-notes.md) with tags and publication dates.
- [List items from a custom content type](list-content-type-items.md), such as FAQs or store locations.
- [Load translations into i18next](use-cms-with-i18next.md) in a React app.

The CMS routes return published documents only. A draft and a missing document can both appear as not found. Rich-text fields are returned as the editor's JSON structure, not as rendered HTML; render them with an appropriate rich-text renderer.

## Delivery behavior

Tenant-named reads are cached for about 60 seconds, with up to about five additional minutes behind a CDN. A newly published edit may not appear immediately. See the platform's [CMS caching guide](https://docs.ovok.com/cms#caching).

## Related platform guides

- [Ovok CMS](https://docs.ovok.com/cms)
- [Enable CMS for a project](https://docs.ovok.com/cms#enable-the-cms)
- [CMS collection routes](https://docs.ovok.com/cms/list-collection-items)
- [CMS access and authentication](https://docs.ovok.com/cms#who-can-read-content)
