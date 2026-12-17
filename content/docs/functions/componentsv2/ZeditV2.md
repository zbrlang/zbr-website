# ZeditV2

Replaces the components of an existing Components V2 message.

## Syntax

```zbr
ZeditV2{channelID;messageID;component;...}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| channelID | snowflake | Yes | - |
| messageID | snowflake | Yes | - |
| component | string | Yes | - |



## Example

```zbr
ZeditV2{123456789012345678;987654321012345678;ZtextDisplay{Updated}}
```

