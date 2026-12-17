# ZselectV2

A Components V2 string select menu with 1 to 25 ZselectOptionV2 options. Put it alone in a ZactionRow. The chosen values are read like a normal select menu.

## Syntax

```zbr
ZselectV2{customID;placeholder?;minValues?;maxValues?;disabled?;option;...}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| customID | string | Yes | - |
| placeholder | string | No | - |
| minValues | integer | No | 1 |
| maxValues | integer | No | 1 |
| disabled | boolean | No | false |
| option | string | Yes | - |



## Example

```zbr
ZactionRow{ZselectV2{color;Pick a color;;;;ZselectOptionV2{Red;red};ZselectOptionV2{Blue;blue}}}
```

