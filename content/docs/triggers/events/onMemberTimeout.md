# onMemberTimeout

Fires when a member is timed out. Requires the GUILD_MEMBERS intent. Only fires when the member was cached before the change. The timeout end is read with `Zoption{until}`.

## When it fires

Member is timed out


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | User ID who was timed out |
| username | Username of the user who was timed out |
| channel_id | Empty |
| guild_id | Guild ID |
| message | Empty. Zoption keys: until (Unix timestamp the timeout ends) |

