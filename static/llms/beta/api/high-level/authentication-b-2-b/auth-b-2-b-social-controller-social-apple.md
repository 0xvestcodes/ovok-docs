---
title: "Authenticate with Apple"
sidebar_label: "Authenticate with Apple"
description: "This API endpoint allows users to authenticate with Apple."
---

# Authenticate with Apple

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method post">POST</span> <code className="endpoint-hero__path">{"/auth/b2b/social/apple"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This API endpoint allows users to authenticate with Apple.
<br />This endpoint should be called after the user has authenticated with Apple and received an authorization code.
<br />The authorization code should be sent in the request body.
<br />This endpoint can be used for registration/login purposes.

<br />**NOTE**: When an application registers with apple, the firstName and lastName is ONLY available during the first login. Subsequent logins will not have this information.

## Example cURL request

```bash
curl -X POST \
 --url 'https://api.staging.ovok.com/auth/b2b/social/apple?tenantId=87ea5dfc-8b8e-384d-8489-79496e706390&clientId=87ea5dfc-8b8e-384d-8489-79496e706390' \
 -H 'Content-Type: application/json' \
 -d '{
    "identityToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3MzEzMzY0NDIsImV4cCI6MTczMTM0MDA0Mn0.MQbovtK2tKu8Zj6_7vaqSVXWunIG8-iuwa6JEXCqXAQ",
    "realUserStatus": 1,
    "authorizationCode": "hfdwe58hgsj734jh358j632gi954g.0.wfgsfv.krsvEREWF_WRFCVsrbc",
    "state": null,
    "fullName": {
        "namePrefix": "Dr.",
        "givenName": "Max",
        "familyName": "Mustermann",
        "nickname": "Maxi",
        "middleName": "John",
        "nameSuffix": "Esq."
    },
    "user": "834456.54ltk5mn78n23jrki7k76564edkl64l12qe.3790",
    "email": "max.mustermann@example.com"
}'
```



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | query | `string` | **yes** | Client ID. |
| `tenantId` | query | `string` | **yes** | Parent project ID. |


## Request body

**Content-Type:** `application/json`

- `identityToken`: `string` **(required)**
- `realUserStatus`: `—` **(required)**
- `authorizationCode`: `—` **(required)**
- `state`: `—` **(required)**
- `fullName`: `object`
- `user`: `—` **(required)**
- `email`: `—` **(required)**


## Responses

| Code | Description |
| --- | --- |
| `200` | Access token, refresh token and expiration time. |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `ResponseTokenDto` (`application/json`)

- `access_token`: `string` **(required)** — Bearer access token. Expires in 1 hour.
- `refresh_token`: `string` — Refresh token.
- `expires_in`: `integer` **(required)** — Token expiration.

**Example**

```json
{
  "access_token": "example.jwt.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMjk0MjEsImV4cCI6MTc5MTAzMzAyMX0.4VdxHjkMvjngnGk20l6kSA1VhzWLqQt32WGkUvddPwk",
  "refresh_token": "example.jwt.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMjk0MjEsImV4cCI6MTc5MTAzMzAyMX0.4VdxHjkMvjngnGk20l6kSA1VhzWLqQt32WGkUvddPwk",
  "expires_in": 3600
}
```
