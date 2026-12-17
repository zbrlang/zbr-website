# onScheduledEventUpdate

Fires when a scheduled event is edited or changes status. Requires the GUILD_SCHEDULED_EVENTS intent. Event fields are read with `Zoption{key}`.

## When it fires

Event changes


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | User ID who created the event |
| username | Username of the user who created the event |
| channel_id | Event channel ID, if any |
| guild_id | Guild ID |
| message | Empty. Zoption keys: name, description, startTime, endTime, status, type, userCount |
| trigger_message_id | Scheduled event ID |

