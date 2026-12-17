# ZactionRow

A Components V2 row that holds either 1 to 5 ZbuttonV2 buttons or a single select menu.

## Syntax

```zbr
ZactionRow{component;...}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| component | string | Yes | - |



## Example

```zbr
ZactionRow{ZbuttonV2{accept;Accept;success};ZbuttonV2{decline;Decline;danger}}
```

