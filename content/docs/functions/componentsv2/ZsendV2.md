# ZsendV2

Sends a Components V2 message to a channel in this server. Returns the message ID when returnID is true.

## Syntax

```zbr
ZsendV2{channelID;returnID;component;...}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| channelID | snowflake | Yes | - |
| returnID | boolean | No | false |
| component | string | Yes | - |



## Example

```zbr
ZsendV2{123456789012345678;false;ZtextDisplay{Hello}}
```

