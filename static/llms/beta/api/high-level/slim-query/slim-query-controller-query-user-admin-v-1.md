---
title: "Query users (Admin compatibility)"
sidebar_label: "Query users (Admin compatibility)"
description: "Compatibility route for legacy cross-project user queries. Prefer `/v1/slim/project/:id/users` for new integrations."
---

# Query users (Admin compatibility)

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/query/admin/user"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Compatibility route for legacy cross-project user queries. Prefer `/v1/slim/project/:id/users` for new integrations.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `sortBy` | query | `string` | no |  |
| `orderBy` | query | `string` | no |  |
| `search` | query | `string` | no |  |
| `profileType` | query | `string` | **yes** |  |
| `project` | query | `string` | no | project is used for scoping when provided by an administrator. |
| `accessPolicy` | query | `string` | no |  |
| `profile` | query | `string` | no |  |
| `user` | query | `string` | no |  |
| `page` | query | `string` | no |  |
| `count` | query | `string` | no |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | User query results retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimUserQueryResponseDto` (`application/json`)

- `total`: `number` **(required)**
- `resources`: `object[]` **(required)**
  - `user`: `object` **(required)**
  - `profile`: `object` **(required)**
  - `membership`: `object` **(required)**
  - `status`: `string` **(required)**
  - `accessPolicy`: `object`

**Example**

```json
{
  "total": 1,
  "resources": [
    {
      "user": {
        "resourceType": "User",
        "id": "9f8a2389-a20c-a075-2aa9-e95093515517",
        "firstName": "Max",
        "lastName": "Mustermann",
        "email": "max.mustermann@example.com",
        "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
        "meta": {
          "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
          "lastUpdated": {}
        }
      },
      "profile": {
        "resourceType": "Practitioner",
        "id": "cd495e76-8385-ecb1-00a6-7e0381de4e42",
        "name": [
          {
            "given": [
              "Max"
            ],
            "family": "Mustermann"
          }
        ],
        "meta": {
          "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
          "lastUpdated": {}
        }
      },
      "membership": {
        "resourceType": "ProjectMembership",
        "id": "d7f418aa-467d-d1ea-f0fc-d2dd841733e6",
        "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
        "user": {
          "reference": "User/9f8a2389-a20c-a075-2aa9-e95093515517"
        },
        "profile": {
          "reference": "Practitioner/cd495e76-8385-ecb1-00a6-7e0381de4e42"
        },
        "accessPolicy": {
          "reference": "AccessPolicy/cca28116-f888-97bf-c336-5b992bd02672"
        },
        "meta": {
          "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
          "lastUpdated": {}
        }
      },
      "status": "Active",
      "accessPolicy": {
        "resourceType": "AccessPolicy",
        "id": "cca28116-f888-97bf-c336-5b992bd02672",
        "name": "Practitioner Access Policy",
        "resource": [
          "Patient",
          "Device"
        ],
        "meta": {
          "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
          "lastUpdated": {}
        }
      }
    }
  ]
}
```
