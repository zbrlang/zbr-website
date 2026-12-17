# ZbuttonV2

A button for ZactionRow or Zsection. Link buttons take a URL instead of a custom ID. Clicks run onInteraction like normal buttons.

## Syntax

```zbr
ZbuttonV2{customID;label?;style?;disabled?;emoji?}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| customID | string | Yes | - |
| label | string | No | - |
| style | string | No | secondary |
| disabled | boolean | No | false |
| emoji | emoji | No | - |



## Example

```zbr
ZbuttonV2{accept;Accept;success}
```

