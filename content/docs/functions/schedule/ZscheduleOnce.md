# ZscheduleOnce

Runs the onSchedule event one time, after a duration or at a Unix timestamp. The optional data text, up to 1000 characters, is read in onSchedule with ZscheduleData.

## Syntax

```zbr
ZscheduleOnce{name;time;channelID?;data?}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| name | string | Yes | - |
| time | string | Yes | - |
| channelID | snowflake | No | current channel |
| data | string | No | - |



## Example

```zbr
ZscheduleOnce{reminder;30m;;stand up}
```

