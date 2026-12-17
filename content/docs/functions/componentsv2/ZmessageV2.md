# ZmessageV2

Makes the reply a Components V2 message built from the given components. It cannot be combined with normal text, embeds, ZaddButton or select menus.

## Syntax

```zbr
ZmessageV2{component;...}
```


## Arguments

| Name | Type | Required | Default |
| :--- | :--- | :--- | :--- |
| component | string | Yes | - |



## Example

```zbr
ZmessageV2{Zcontainer{#5865F2;ZtextDisplay{Hello Zusername}}}
```

