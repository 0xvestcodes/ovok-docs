---
title: Get health status
sidebar_label: Get health status
description: "Get health status using Ovok’s Slim API."
---

# Get health status


| Method | Path |
| --- | --- |
| `GET` | `/v1/slim/health` |

[Authentication](/authentication) · [Access policies](/access-policies)

Returns the health of the Slim API and the systems it depends on. Use it for uptime checks and status screens.

**Auth:** none.

## Behaviour

- `status` is `healthy` when the FHIR store and Redis are available, `degraded` when one is unavailable, and `unhealthy` when both are unavailable. The route still answers `200` in every case, so read `status`, not the HTTP code.
- `externalSystems.fhirStore` and `externalSystems.redis` hold each system's status and, when available, its version, memory and connection figures. `responseTimeMs` is how long the FHIR-store health check took.
- `cache` holds hit, miss and error counts of the application cache since the process started.
- `ovok`, `system` and `serverMetrics` contain monitoring data from the last 5 minutes. They are left out when monitoring is not configured or does not answer.
- `uptimeSeconds` is the time since this process started. `version` is `null` when the deployment does not set one.

## Example

```bash
curl -X GET 'https://api.sandbox.ovok.com/v1/slim/health'
```

## Successful response

`200` — Health of the Slim API and the systems it depends on.
