# ZscheduleResume

Resumes a paused schedule. Cron and interval schedules continue from the next time they are due. A paused one-time schedule whose time has passed runs right away.

## Syntax

```zbr
ZscheduleResume{name}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| name | string | Yes | - |



## Example

```zbr
ZscheduleResume{morning}
```

