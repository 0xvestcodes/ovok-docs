---
title: "Get access policy"
sidebar_label: "Get access policy"
description: "# Get Access Policy by ID"
---

# Get access policy

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/policy/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Get Access Policy by ID

Retrieves a single access policy (role) by its FHIR `AccessPolicy` resource ID, along with the list of practitioners currently assigned to it.

**Path Parameters:**
- `id` (string) -- AccessPolicy resource ID.

**Auth:** Bearer token. Requires `Practitioner:update` access via the role-based access guard.

**Response:** An `RBACWithMembers` object containing:
- `policy` -- the full FHIR `AccessPolicy` resource (name, resource-level permissions, meta).
- `members` -- array of `{ reference, display }` summaries for each Practitioner whose `ProjectMembership` points to this policy.

**Notes:**
- The server uses `_revinclude=ProjectMembership:access-policy` and `_include:iterate=ProjectMembership:profile` to fetch the policy, its memberships, and the linked Practitioner resources in a single Medplum search.
- Returns 404 if the policy ID does not exist or is not visible to the admin client.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Access policy retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimPolicyResponseDto` (`application/json`)

- `policy`: `object` **(required)**
  - `resourceType`: `string` **(required)**
  - `id`: `string` **(required)**
  - `name`: `string` **(required)**
  - `resource`: `object[]`
  - `meta`: `object`
- `members`: `object[]` **(required)**
  - `reference`: `string` **(required)**
  - `display`: `string`

**Example**

```json
{
  "policy": {
    "resourceType": "AccessPolicy",
    "id": "cca28116-f888-97bf-c336-5b992bd02672",
    "name": "Practitioner Access Policy",
    "resource": [
      {
        "resourceType": "Patient",
        "interaction": [
          "read",
          "search",
          "update"
        ]
      },
      {
        "resourceType": "Device",
        "interaction": [
          "read",
          "search"
        ],
        "readonly": true
      }
    ],
    "meta": {
      "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
      "author": {
        "reference": "Practitioner/cd495e76-8385-ecb1-00a6-7e0381de4e42"
      },
      "lastUpdated": {}
    }
  },
  "members": [
    {
      "reference": "Practitioner/cd495e76-8385-ecb1-00a6-7e0381de4e42",
      "display": "Dr. Max John Mustermann"
    },
    {
      "reference": "Practitioner/19263dc5-b9c6-0f14-af25-193a8e813a1d",
      "display": "Dr. Max Mustermann"
    }
  ]
}
```
