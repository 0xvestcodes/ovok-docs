---
title: "Get Sleep Statistics"
sidebar_label: "Get Sleep Statistics"
description: "# Get Sleep Statistics"
---

# Get Sleep Statistics

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/sleep/statistics"}</code></div>
</div>

<ApiBase inline={false} />

</div>

# Get Sleep Statistics

Returns sleep statistics for a patient, grouped by device. Each device entry contains the current day's sleep metrics alongside averages computed from the preceding `lastDayCount` days. The response powers the dashboard's sleep detail view.

**Auth:** Bearer token. Requires `Observation:read` and `Observation:search` access via the role-based access guard.

**Query Parameters:**
- `endDate` (ISO 8601 datetime, required) -- the reference date for which statistics are calculated.
- `lastDayCount` (integer, 1-30, default `7`) -- number of preceding days used to compute the comparison average.
- `patientId` (UUID, required) -- the FHIR Patient resource ID.

**Response:** A `Record<string, SleepStatisticsForDevice>` keyed by device reference (e.g. `Device/<id>`). Each value contains the current day's sleep duration, out-of-bed count, and sleep/wake periods, plus rolling averages from the previous days.

**Side Effects:**
- None. This is a read-only endpoint.

**Notes:**
- The date range is computed in the project's configured timezone. Observations are filtered so that only sleep periods whose `effectivePeriod.end` falls strictly after the range start are included -- this avoids double-counting a sleep period that ended on the boundary day.
- Results are cached for 60 seconds per `(projectId, patientId, endDate, lastDayCount)` tuple. The cache is version-keyed against the trends cache version, so threshold or data changes that bump that version automatically invalidate stale entries.
- Only observations that fall within an active `DeviceUseStatement` window for the device are counted. If no `DeviceUseStatement` records exist for the patient, all observations are included (legacy fallback).
- The server first queries the custom `sleep-stats` code. If no results are found, it falls back to LOINC-shaped records (`93832-4` for sleep duration, `103216-8` for out-of-bed count) and merges same-day observations by device.
- Returns an empty object `{}` when no qualifying observations exist.



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `endDate` | query | `string` | **yes** | The date to get the sleep statistics for, the full ISO 8601 date string is required |
| `lastDayCount` | query | `string` | no | The number of days to compare the sleep statistics with! |
| `patientId` | query | `string` | **yes** | The patient ID to get the sleep statistics for |



## Responses

| Code | Description |
| --- | --- |
| `200` | Successfully retrieved sleep statistics data grouped by device |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `SleepStatisticsResponseDto` (`application/json`)

`object`

**Example**

```json
{
  "device-123": {
    "totalSleepTimeSeconds": {
      "current": 28800,
      "average": 28000,
      "diff": 800
    },
    "sleepEfficiencyPercentage": {
      "current": 95,
      "average": 90,
      "diff": 5
    },
    "wakeAfterSleepOnsetSeconds": {
      "current": 300,
      "average": 400,
      "diff": -100
    },
    "totalBedTimeSeconds": {
      "current": 30000,
      "average": 30000,
      "diff": 0
    },
    "sleepStartTime": {
      "current": {},
      "average": {},
      "diff": -600
    },
    "sleepEndTime": {
      "current": {},
      "average": {},
      "diff": -300
    },
    "sleepOnsetLatencySeconds": {
      "current": 600,
      "average": 900,
      "diff": -300
    },
    "outOfBedCount": {
      "current": 1,
      "average": 1,
      "diff": 0
    },
    "wakeUpLatencySeconds": {
      "current": 300,
      "average": 300,
      "diff": 0
    }
  }
}
```
