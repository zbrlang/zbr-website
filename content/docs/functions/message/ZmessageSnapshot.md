# ZmessageSnapshot

Reads the first snapshot of a forwarded message. Fields: content, timestamp, attachments, embeds.

## Syntax

```zbr
ZmessageSnapshot{messageID;fieldName}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| messageID | snowflake | Yes | - |
| fieldName | string | Yes | - |



## Example

```zbr
ZmessageSnapshot{123456789012345678;content}
```

