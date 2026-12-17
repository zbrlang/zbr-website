# ZscheduleCron

Runs the onSchedule event on a cron pattern (minute hour day month weekday) in the current timezone. Saving a name that already exists replaces it. A server can have 25 schedules. The optional data text, up to 1000 characters, is read in onSchedule with ZscheduleData.

## Syntax

```zbr
ZscheduleCron{name;cron;channelID?;data?}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| name | string | Yes | - |
| cron | string | Yes | - |
| channelID | snowflake | No | current channel |
| data | string | No | - |



## Example

```zbr
ZscheduleCron{morning;0 9 * * *;;daily post}
```

