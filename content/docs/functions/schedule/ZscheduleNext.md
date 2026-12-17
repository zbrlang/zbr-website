# ZscheduleNext

Returns when a schedule runs next, as a Unix timestamp or formatted with a time format.

## Syntax

```zbr
ZscheduleNext{name;format?}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| name | string | Yes | - |
| format | string | No | - |



## Example

```zbr
ZscheduleNext{morning;%Y-%m-%d %H:%M}
```

