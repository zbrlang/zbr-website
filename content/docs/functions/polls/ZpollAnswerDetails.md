# ZpollAnswerDetails

Returns JSON with the text, emoji and vote count of one answer in a poll.

## Syntax

```zbr
ZpollAnswerDetails{pollID;answerID;channelID?}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| pollID | snowflake | Yes | - |
| answerID | integer | Yes | - |
| channelID | snowflake | No | current channel |



## Example

```zbr
ZpollAnswerDetails{1234567890123456789;1}
```

