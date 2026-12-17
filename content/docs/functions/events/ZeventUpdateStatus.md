# ZeventUpdateStatus

Starts, ends or cancels a scheduled event. Status is active, completed or canceled.

## Syntax

```zbr
ZeventUpdateStatus{eventID;status}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| eventID | snowflake | Yes | - |
| status | integer | Yes | - |



## Example

```zbr
ZeventUpdateStatus{1234567890123456789;active}
```

