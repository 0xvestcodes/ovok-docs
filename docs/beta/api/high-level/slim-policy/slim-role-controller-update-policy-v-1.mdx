---
title: "Update access policy"
sidebar_label: "Update access policy"
description: "Updates an existing access policy."
---

# Update access policy

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/slim/policy/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Updates an existing access policy.

**Side Effects:**

- Policy data is modified in the system
- Project memberships are updated to reflect policy changes
- User permissions are immediately affected by the policy changes
- All users within the project scope are impacted by the updated policy



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `policy`: `object` **(required)**
- `members`: `array` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Access policy updated successfully. |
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
