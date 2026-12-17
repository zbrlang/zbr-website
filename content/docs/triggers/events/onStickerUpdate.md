# onStickerUpdate

Fires when a guild sticker is added, edited or removed. Requires the GUILD_EMOJIS_AND_STICKERS intent. Sticker fields are read with `Zoption{key}`.

## When it fires

Guild stickers change


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | Empty |
| username | Empty |
| channel_id | Empty |
| guild_id | Guild ID |
| message | Empty. Zoption keys: count, names (comma separated) |

