# Zsection

A Components V2 section with 1 to 3 text displays and one accessory, either a ZthumbnailV2 or a ZbuttonV2, as the last argument.

## Syntax

```zbr
Zsection{text;...;accessory}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| text | string | Yes | - |
| accessory | string | Yes | - |



## Example

```zbr
Zsection{ZtextDisplay{Server info};ZthumbnailV2{https://example.com/icon.png}}
```

