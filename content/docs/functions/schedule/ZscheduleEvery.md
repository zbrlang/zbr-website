# ZscheduleEvery

Runs the onSchedule event repeatedly on an interval. The shortest interval is 1 minute. The optional data text, up to 1000 characters, is read in onSchedule with ZscheduleData.

## Syntax

```zbr
ZscheduleEvery{name;duration;channelID?;data?}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| name | string | Yes | - |
| duration | duration | Yes | - |
| channelID | snowflake | No | current channel |
| data | string | No | - |



## Example

```zbr
ZscheduleEvery{hourly;1h;;check}
```

