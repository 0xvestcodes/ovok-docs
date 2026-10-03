---
title: "Delete access policy"
sidebar_label: "Delete access policy"
description: "Deletes an access policy."
---

# Delete access policy

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method delete">DELETE</span> <code className="endpoint-hero__path">{"/v1/slim/policy/{id}"}</code></div>
</div>

<ApiBase inline={false} />

</div>

Deletes an access policy.

**Side Effects:**

- Policy is permanently removed from the system
- Project memberships are updated to remove the policy
- User permissions are immediately affected by the policy removal
- Users may lose access to resources previously allowed by the deleted policy
- This operation is irreversible



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Access policy deleted successfully. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |
