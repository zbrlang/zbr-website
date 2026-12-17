# onInviteCreate

Fires when an invite is created. Requires the GUILD_INVITES intent. Invite fields are read with `Zoption{key}`.

## When it fires

Invite is created


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | User ID who created the invite |
| username | Username of the user who created the invite |
| channel_id | Channel ID the invite points to |
| guild_id | Guild ID |
| message | Empty. Zoption keys: code, maxUses, maxAge, temporary |
| trigger_message_id | Invite code |

