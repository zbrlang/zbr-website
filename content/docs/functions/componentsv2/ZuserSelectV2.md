# ZuserSelectV2

A Components V2 select menu for choosing users. Put it alone in a ZactionRow.

## Syntax

```zbr
ZuserSelectV2{customID;placeholder?;minValues?;maxValues?;disabled?}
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
ZactionRow{ZuserSelectV2{people;Pick members;1;3}}
```

