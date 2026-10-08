---
title: GraphQL
sidebar_label: GraphQL
description: Query Ovok FHIR data with GraphQL, inspect the sandbox schema, and choose between GraphQL and REST.
---

# GraphQL

GraphQL lets a client describe the fields it needs and receive them in one JSON response. In Ovok, the GraphQL schema exposes FHIR resources and search operations. The resource remains FHIR; GraphQL changes how your application asks for it.

Use GraphQL when a client needs a focused response shape. Use the FHIR REST API when you need a standard resource interaction or an Ovok FHIR operation. Both paths are governed by the authenticated client's project access. GraphQL does not bypass an [AccessPolicy](/access-policies).

## Endpoint

Send a `POST` request to the FHIR R4 GraphQL endpoint:

```text
https://api.sandbox.ovok.com/fhir/R4/$graphql
```

The request body is JSON with a `query` string. Add `variables` when the query declares variables.

| Header | Value |
| --- | --- |
| `Authorization` | `Bearer <access-token>` |
| `Content-Type` | `application/json` |

## How a query is shaped

A GraphQL operation names the operation, calls a field exposed by the schema, and selects the fields to return. This example asks for a limited list of Patient IDs:

```graphql
query ListPatients($count: Int) {
  PatientList(_count: $count) {
    id
  }
}
```

The sandbox schema exposes `PatientList` with `_count: Int` and returns Patient resources. The `id` selection keeps this example's response small. Add only the FHIR fields the screen needs, and use the [Patient reference](/api/fhir/r4/patient) to understand those fields.

Pass the variable separately from the query:

```json
{
  "query": "query ListPatients($count: Int) { PatientList(_count: $count) { id } }",
  "variables": {
    "count": 10
  }
}
```

GraphQL variables keep values separate from the operation text. Use the exact argument names and types exposed by your environment's schema. FHIR search still uses supported search parameters; GraphQL does not make arbitrary resource fields searchable. See [FHIR basics](/fhir-basics) and the [FHIR resource reference](/api/fhir/r4) for the model and supported parameters.

## Get a sandbox token

For this guide, use a confidential `ClientApplication` with the OAuth `client_credentials` grant. The client secret must stay on a trusted server or in a local secret manager. **Never bundle it in a browser or mobile application, commit it to source control, or print it in logs.** Patient-facing apps should use the Ovok authentication flow or SDK instead; see [Authentication](/authentication), [React SDK](/web-sdk), and [Mobile SDK](/native-sdk).

Set `OVOK_CLIENT_ID` and `OVOK_CLIENT_SECRET` in your local environment from a secure source. The sandbox discovery document advertises the token endpoint; for the checked sandbox it is `https://api.sandbox.ovok.com/oauth2/token`.

```bash
OVOK_TOKEN="$(
  curl --fail-with-body --silent --show-error \
    --request POST \
    --url 'https://api.sandbox.ovok.com/oauth2/token' \
    --user "${OVOK_CLIENT_ID}:${OVOK_CLIENT_SECRET}" \
    --header 'Content-Type: application/x-www-form-urlencoded' \
    --data-urlencode 'grant_type=client_credentials' \
  | jq -er '.access_token'
)"
```

The command keeps the token in `OVOK_TOKEN` rather than printing it. Client-credentials tokens represent the client application, not a patient or practitioner. Grant the client only the project permissions its integration needs.

## Test the GraphQL endpoint

Start with an introspection query. It checks that the authenticated request reaches the GraphQL schema without reading or changing patient data.

```bash
curl --fail-with-body --silent --show-error \
  --request POST \
  --url 'https://api.sandbox.ovok.com/fhir/R4/$graphql' \
  --header "Authorization: Bearer ${OVOK_TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{"query":"query SchemaCheck { __schema { queryType { name } mutationType { name } } }"}'
```

The sandbox returned this schema summary during verification:

```json
{
  "data": {
    "__schema": {
      "queryType": { "name": "QueryType" },
      "mutationType": { "name": "MutationType" }
    }
  }
}
```

The verified schema also exposes `PatientList(_count: Int, ...): [Patient]` and `PatientCreate(res: PatientCreate!): Patient`. Those signatures describe available operations; they do not grant permission to use them. This guide demonstrates read-only requests. Before using a mutation, inspect its input type and confirm the ClientApplication's AccessPolicy and project scope. Use synthetic records in sandbox.

## Introspection and the schema

GraphQL introspection asks the server to describe its schema using fields such as `__schema` and `__type`. In sandbox, the query above is enabled. Other environments may disable introspection with a platform-wide setting. The project feature named [`graphql-introspection`](/settings-and-features/features/graphql-introspection) does not enable or disable it.

If a query fails because a field or argument is unknown, inspect the schema available in that environment and compare it with the published [FHIR resources](/api/fhir/r4). Do not assume every field in the FHIR specification is exposed as a GraphQL argument.

## Read the response

A successful response puts selected values under `data`. A request can also return an `errors` array; check for it even when the HTTP response is `200`.

```json
{
  "data": {
    "PatientList": [
      { "id": "<patient-id>" }
    ]
  }
}
```

The response above illustrates the shape of a resource query; it is not a patient record returned during the schema check. Avoid selecting or logging personal or clinical fields your application does not need.

## GraphQL or REST?

| Use GraphQL when… | Use FHIR REST when… |
| --- | --- |
| A screen needs a selected set of fields. | You need the standard FHIR read, create, update, patch, delete, or search interaction. |
| The environment's schema exposes the query or mutation you need. | You need an Ovok FHIR operation such as `$populate`, `$extract`, or `$lastn`. |
| You want to send query variables separately from the operation. | An SDK or integration is already built around the REST resource format. |

For resource structure, search parameters, and REST interactions, use [FHIR resources](/api/fhir/r4), [FHIR basics](/fhir-basics), and [Ovok primitives](/primitives). For environment-specific introspection behavior, see [`graphql-introspection`](/settings-and-features/features/graphql-introspection).
