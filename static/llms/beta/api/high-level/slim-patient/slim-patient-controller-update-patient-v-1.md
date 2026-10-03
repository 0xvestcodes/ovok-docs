---
title: "Update patient"
sidebar_label: "Update patient"
description: "Updates an existing patient's information."
---

# Update patient

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method put">PUT</span> <code className="endpoint-hero__path">{"/v1/slim/patient/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Updates an existing patient's information.

**Side Effects:**

- Patient data is modified in the FHIR system
- Associated devices may be updated if patient relationships change
- Historical data remains intact, but new data will reflect the updated patient information
- Any active monitoring or alerts may be affected by the changes



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |


## Request body

**Content-Type:** `application/json`

- `name`: `array` **(required)**
- `gender`: `—`
- `birthDate`: `—`
- `deviceId`: `—`
- `organizationId`: `—`
- `locationId`: `—`
- `residentState`: `string`
- `dischargeDate`: `string`


## Responses

| Code | Description |
| --- | --- |
| `200` | Patient updated successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimPatientResponseDto` (`application/json`)

- `id`: `string` **(required)**
- `name`: `object[]` **(required)**
  - `use`: `string` **(required)**
  - `given`: `string[]` **(required)**
  - `family`: `string` **(required)**
- `gender`: `string`
- `birthDate`: `string`
- `deviceId`: `string` **(required)**
- `organizationId`: `string`
- `locationId`: `string`
- `floor`: `string`
- `room`: `string`
- `bed`: `string`
- `residentState`: `string` **(required)**
- `admissionDate`: `string`
- `dischargeDate`: `string`

**Example**

```json
{
  "id": "de5c57ff-7257-57b0-13ab-aab6f5f91498",
  "name": [
    {
      "use": "official",
      "given": [
        "Max"
      ],
      "family": "Mustermann"
    }
  ],
  "gender": "male",
  "birthDate": {},
  "deviceId": "a5a74a6d-f092-78b8-8cb6-ea23b7d7f257",
  "organizationId": "519255ae-1f74-ffc5-ddd2-9979295c7572",
  "locationId": "d219c681-01f5-32de-10ad-d2cf42fb9dbe",
  "floor": "2",
  "room": "201",
  "bed": "A",
  "residentState": "active",
  "admissionDate": {}
}
```
