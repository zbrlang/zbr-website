# onSchedule

Fires when a schedule made with ZscheduleCron, ZscheduleEvery or ZscheduleOnce runs. The schedule name is read with `ZscheduleName` or `Zoption{name}`.

## When it fires

A schedule is due


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | Empty |
| username | Empty |
| channel_id | Channel ID the schedule was created with |
| guild_id | Guild ID |
| message | Empty. Zoption keys: name, type (cron, every or once) |
| trigger_message_id | Schedule name |

