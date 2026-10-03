---
title: "Export patient data to PDF"
sidebar_label: "Export patient data to PDF"
description: "Exports patient data and associated resources as a PDF document."
---

# Export patient data to PDF

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/v1/slim/export/pdf"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Exports patient data and associated resources as a PDF document.

**Side Effects:**

- A new PDF document is generated and stored in the system
- Document reference is created in the FHIR system linking to the generated PDF
- Binary resource is created to store the PDF content
- Patient data is compiled and formatted for export
- Document becomes available for download and sharing




## Request body

**Content-Type:** `application/json`

- `code`: `string` **(required)**
- `mailTo`: `array`
- `timeZone`: `string`
- `language`: `string` **(required)**
- `patientId`: `string` **(required)**
- `period`: `object` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | PDF export created successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SlimExportPdfResponseDto` (`application/json`)

- `documentReference`: `object` **(required)**
  - `resourceType`: `string` **(required)**
  - `id`: `string` **(required)**
  - `status`: `string` **(required)**
  - `type`: `object` **(required)**
  - `subject`: `object` **(required)**
  - `content`: `object[]` **(required)**
  - `created`: `string` **(required)**
- `binary`: `object` **(required)**
  - `resourceType`: `string` **(required)**
  - `id`: `string` **(required)**
  - `contentType`: `string` **(required)**
  - `data`: `string`
- `downloadUrl`: `string` **(required)**
- `expiresAt`: `string`

**Example**

```json
{
  "documentReference": {
    "resourceType": "DocumentReference",
    "id": "a399fd4d-cbed-5726-8f61-3e8fd866d47d",
    "status": "current",
    "type": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "11502-2",
          "display": "Laboratory report"
        }
      ]
    },
    "subject": {
      "reference": "Patient/de5c57ff-7257-57b0-13ab-aab6f5f91498",
      "display": "Max Mustermann"
    },
    "content": [
      {
        "attachment": {
          "contentType": "application/pdf",
          "url": "https://api.example.com/binary/66639f7d-455d-d71f-aa91-47f5d69e5ce8",
          "size": 1024000,
          "title": "Patient Data Export - Max Mustermann"
        }
      }
    ],
    "created": {}
  },
  "binary": {
    "resourceType": "Binary",
    "id": "66639f7d-455d-d71f-aa91-47f5d69e5ce8",
    "contentType": "application/pdf"
  },
  "downloadUrl": "https://api.example.com/binary/66639f7d-455d-d71f-aa91-47f5d69e5ce8/download",
  "expiresAt": {}
}
```
