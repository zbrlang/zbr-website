# ZmentionableSelectV2

A Components V2 select menu for choosing users and roles. Put it alone in a ZactionRow.

## Syntax

```zbr
ZmentionableSelectV2{customID;placeholder?;minValues?;maxValues?;disabled?}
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
ZactionRow{ZmentionableSelectV2{targets;Pick who}}
```

