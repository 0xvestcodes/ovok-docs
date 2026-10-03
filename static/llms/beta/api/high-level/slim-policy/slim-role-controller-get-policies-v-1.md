---
title: "List access policies"
sidebar_label: "List access policies"
description: "Retrieves access policies with optional filtering."
---

# List access policies

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/policy"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Retrieves access policies with optional filtering.

**Side Effects:**

- No side effects - this is a read-only operation
- Returns policy information filtered by user permissions
- Includes project membership details



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |
| `sortBy` | query | `string` | no |  |
| `orderBy` | query | `string` | no |  |
| `projectId` | query | `string` | no |  |
| `profile` | query | `string` | no |  |
| `search` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Access policies retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimPolicyListResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `resources`: `object[]` **(required)**
  - `policy`: `object` **(required)**
  - `members`: `object[]` **(required)**

**Example**

```json
{
  "total": 2,
  "resources": [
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
        }
      ]
    },
    {
      "policy": {
        "resourceType": "AccessPolicy",
        "id": "4c8bf5ff-1416-e255-cfe8-4335fa7299d8",
        "name": "Admin Access Policy",
        "resource": [
          {
            "resourceType": "Patient"
          },
          {
            "resourceType": "Device",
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
  ]
}
```
