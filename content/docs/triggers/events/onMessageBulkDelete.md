# onMessageBulkDelete

Fires when many messages are deleted at once, such as by a purge. Requires the GUILD_MESSAGES intent. Details are read with `Zoption{key}`.

## When it fires

Messages are bulk deleted


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | Empty |
| username | Empty |
| channel_id | Channel ID |
| guild_id | Guild ID |
| message | Empty. Zoption keys: count, messageIDs (comma separated) |

