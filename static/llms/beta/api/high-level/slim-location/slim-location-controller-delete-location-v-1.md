---
title: "Delete location"
sidebar_label: "Delete location"
description: "Deletes a location and all associated data."
---

# Delete location

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method delete">DELETE</span> <code className="endpoint-hero__path">{"/v1/slim/location/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Deletes a location and all associated data.

**Side Effects:**

- Location resource is permanently removed from the FHIR system
- All associated devices are unassigned from the location
- Location's historical data and observations are preserved but become orphaned
- Any active monitoring or alerts for this location are terminated
- This operation is irreversible



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Location deleted successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
