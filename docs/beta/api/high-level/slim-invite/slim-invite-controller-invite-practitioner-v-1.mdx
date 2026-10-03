---
title: "Invite practitioner"
sidebar_label: "Invite practitioner"
description: "Invites a new practitioner to the project."
---

# Invite practitioner

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/invite/practitioner"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Invites a new practitioner to the project.

**Side Effects:**

- A new user account is created if the practitioner doesn't exist
- Project membership is created linking the practitioner to the project
- Invitation email is sent to the practitioner
- Practitioner gains access to project resources based on their role
- User becomes available for assignment to patients and devices
- Response includes `status: Pending` until invite is completed (password set)




## Request body

**Content-Type:** `application/json`

- `email`: `string` **(required)**
- `name`: `string` **(required)**
- `surname`: `string` **(required)**
- `accessPolicyId`: `string` **(required)**
- `admin`: `boolean`
- `projectId`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Practitioner invited successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimInviteResponseDto` (`application/json`)

- `membership`: `object` **(required)**
  - `resourceType`: `string` **(required)**
  - `id`: `string` **(required)**
  - `project`: `string`
  - `user`: `object`
  - `profile`: `object`
  - `accessPolicy`: `object`
  - `meta`: `object`
- `profile`: `object` **(required)**
  - `resourceType`: `string` **(required)**
  - `id`: `string` **(required)**
  - `name`: `object[]`
  - `meta`: `object`
- `status`: `string` **(required)**

**Example**

```json
{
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
      "reference": "AccessPolicy/cca28116-f888-97bf-c336-5b992bd02672",
      "display": "Practitioner Access Policy"
    },
    "meta": {
      "project": "f6f4da8d-93e8-8a08-220e-03b7810451d3",
      "author": {
        "reference": "Practitioner/cd495e76-8385-ecb1-00a6-7e0381de4e42"
      },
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
  "status": "Pending"
}
```
