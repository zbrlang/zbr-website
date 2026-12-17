# onPresenceUpdate

Fires when a member's status or activity changes. Requires the GUILD_PRESENCES intent. This fires very often on large servers, so keep the code short. Details are read with `Zoption{key}`.

## When it fires

Member status or activity changes


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | User ID |
| username | Username of the user, if known |
| channel_id | Empty |
| guild_id | Guild ID |
| message | Empty. Zoption keys: status (e.g. Online, Idle, DoNotDisturb, Offline), activity (name of the first activity) |

