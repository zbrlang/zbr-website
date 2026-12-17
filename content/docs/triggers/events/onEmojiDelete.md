# onEmojiDelete

Fires when a custom emoji is removed from a guild. Requires the GUILD_EMOJIS_AND_STICKERS intent. Emoji fields are read with `Zoption{key}`.

## When it fires

Emoji is removed


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | User ID who uploaded the emoji, if known |
| username | Username of the user who uploaded the emoji |
| channel_id | Empty |
| guild_id | Guild ID |
| message | Empty. Zoption keys: name, animated, available |
| trigger_message_id | Emoji ID |

