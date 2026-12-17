# ZpollExpiration

Returns the end timestamp of a poll message, or nothing if it has none.

## Syntax

```zbr
ZpollExpiration{pollID;channelID?}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| pollID | snowflake | Yes | - |
| channelID | snowflake | No | current channel |



## Example

```zbr
ZpollExpiration{1234567890123456789}
```

