# ZroleSelectV2

A Components V2 select menu for choosing roles. Put it alone in a ZactionRow.

## Syntax

```zbr
ZroleSelectV2{customID;placeholder?;minValues?;maxValues?;disabled?}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| customID | string | Yes | - |
| placeholder | string | No | - |
| minValues | integer | No | 1 |
| maxValues | integer | No | 1 |
| disabled | boolean | No | false |



## Example

```zbr
ZactionRow{ZroleSelectV2{roles;Pick roles}}
```

