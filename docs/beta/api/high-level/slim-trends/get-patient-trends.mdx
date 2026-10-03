---
title: "Get Patient Trends Data"
sidebar_label: "Get Patient Trends Data"
description: "This endpoint retrieves patient health trend data grouped by device and graph type. It aggregates observations within a specified date range and compares them a"
---

# Get Patient Trends Data

<div className="endpoint-hero">

<div className="endpoint-hero__paths">
  <div className="endpoint-hero__path-row"><span className="api-method get">GET</span> <code className="endpoint-hero__path">{"/v1/slim/trends/graphs"}</code></div>
</div>

<ApiBase inline={false} />

</div>

This endpoint retrieves patient health trend data grouped by device and graph type. It aggregates observations within a specified date range and compares them against configured thresholds and baselines.

## Parameters

| Parameter   | In      | Description                                                                                    | Example                     |
| ----------- | ------- | ---------------------------------------------------------------------------------------------- | --------------------------- |
| `patientId` | `query` | The Patient FHIR resource ID                                                                   | `c3499c27-2973-0a7f-807e-fb8676a92dcb`        |
| `startDate` | `query` | Start date of the data range (ISO 8601 format)                                                 | `2024-01-01T00:00:00Z`      |
| `endDate`   | `query` | End date of the data range (ISO 8601 format)                                                   | `2024-01-31T23:59:59Z`      |
| `graphType` | `query` | Comma-separated list of graph types to retrieve (Valid values: `heartRate`, `respiratoryRate`) | `heartRate,respiratoryRate` |

## Example cURL request

```bash
curl -X GET \
  'https://api.staging.ovok.com/v1/slim/trends/graphs?patientId=c3499c27-2973-0a7f-807e-fb8676a92dcb&startDate=2024-01-01T00:00:00Z&endDate=2024-01-31T23:59:59Z&graphType=heartRate,respiratoryRate' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3OTEwMzk4NzYsImV4cCI6MTc5MTA0MzQ3Nn0.taVwIGrk1BB1InLcw3QMs9ni4hIh6XspORnJczusgnI'
```

## Example JSON response

```json
{
  "heartRate": {
    "device-123": {
      "dataPoints": [
        {
          "timestamp": "2024-01-01T00:00:00Z",
          "timestampMs": 1704067200000,
          "data": 72,
          "maxThreshold": 100,
          "minThreshold": 60,
          "maxBaseLine": 90,
          "minBaseLine": 65,
          "pointTimestamp": "2024-01-01T08:30:00Z",
          "pointTimestampRange": {
            "start": "2024-01-01T07:30:00Z",
            "end": "2024-01-01T08:30:00Z"
          }
        },
        {
          "timestamp": "2024-01-02T00:00:00Z",
          "timestampMs": 1704153600000,
          "data": 75,
          "maxThreshold": 100,
          "minThreshold": 60,
          "maxBaseLine": 90,
          "minBaseLine": 65,
          "pointTimestamp": "2024-01-02T09:15:00Z",
          "pointTimestampRange": {
            "start": "2024-01-01T07:30:00Z",
            "end": "2024-01-02T09:15:00Z"
          }
        }
      ],
      "stats": {
        "average": 73.5,
        "max": 75,
        "min": 72,
        "total": 2
      }
    }
  },
  "respiratoryRate": {
    "device-123": {
      "dataPoints": [
        {
          "timestamp": "2024-01-01T00:00:00Z",
          "timestampMs": 1704067200000,
          "data": 16,
          "maxThreshold": 20,
          "minThreshold": 12,
          "maxBaseLine": 18,
          "minBaseLine": 14,
          "pointTimestamp": "2024-01-01T08:30:00Z",
          "pointTimestampRange": {
            "start": "2024-01-01T07:30:00Z",
            "end": "2024-01-01T08:30:00Z"
          }
        }
      ],
      "stats": {
        "average": 16,
        "max": 16,
        "min": 16,
        "total": 1
      }
    }
  }
}
```

## Response structure

The response is organized by graph type, then by device ID, with each device containing:

- **dataPoints**: Array of timestamped measurements with threshold comparisons
- **stats**: Statistical summary (average, min, max, total count)



## Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `patientId` | query | `string` | **yes** |  |
| `startDate` | query | `string` | **yes** |  |
| `endDate` | query | `string` | **yes** |  |
| `graphType` | query | `string` | **yes** |  |



## Responses

| Code | Description |
| --- | --- |
| `200` | Trends data retrieved successfully. Successfully retrieved trends data grouped by device and graph type |
| `400` | The request could not be operated by the server. |
| `401` | The resource owner or authorization server denied the request. |
| `404` | The requested resource could not be found. |
| `422` | The request could not be validated by the server. |
| `500` | The server encountered an unexpected condition. Please try again later. |


### `200` → `GetGraphsDataResponseDto` (`application/json`)

Trends data grouped by graph type and device ID

`object`
