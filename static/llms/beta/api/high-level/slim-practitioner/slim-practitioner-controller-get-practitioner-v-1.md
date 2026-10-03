---
title: "Get practitioner"
sidebar_label: "Get practitioner"
description: "Retrieve a practitioner profile by ID. When requesting your own profile only `Practitioner:read` is required; requesting another practitioner additionally requi"
---

# Get practitioner

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/practitioner/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Retrieve a practitioner profile by ID. When requesting your own profile only `Practitioner:read` is required; requesting another practitioner additionally requires `Practitioner:update`.


## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Practitioner profile retrieved successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimPractitionerDto` (`application/json`)

- `id`: `string`
- `name`: `string`
- `surname`: `string`
- `email`: `string`
- `phone`: `string`
- `address`: `object`
  - `line`: `string`
  - `city`: `string`
  - `state`: `string`
  - `postalCode`: `string`
  - `country`: `string`
- `photo`: `string`
- `meta`: `object`
  - `author`: `string`

**Example**

```json
{
  "name": "John",
  "surname": "Doe",
  "email": "john.doe@example.com",
  "phone": "+491234567890",
  "address": {
    "line": "123 Main St",
    "city": "Anytown",
    "state": "NY",
    "postalCode": "12345",
    "country": "USA"
  }
}
```
