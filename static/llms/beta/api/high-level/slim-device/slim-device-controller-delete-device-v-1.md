---
title: "Delete device"
sidebar_label: "Delete device"
description: "Deletes a device and all associated data."
---

# Delete device

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method delete">DELETE</span> <code className="endpoint-hero__path">{"/v1/slim/device/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Deletes a device and all associated data.

**Side Effects:**

- Device resource is permanently removed from the FHIR system
- Device is unassigned from any patients, locations, or organizations
- Device's historical telemetry data is preserved but becomes orphaned
- Any active monitoring or alerts for this device are terminated
- This operation is irreversible



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Device deleted successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
