# onEntitlementDelete

Fires when an entitlement is removed. Entitlement fields are read with `Zoption{key}`.

## When it fires

Entitlement is deleted


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | User ID the entitlement belongs to, if any |
| username | Empty |
| channel_id | Empty |
| guild_id | Guild ID, if the entitlement belongs to a server |
| message | Empty. Zoption keys: skuID, kind (e.g. Purchase), deleted, startsAt, endsAt |
| trigger_message_id | Entitlement ID |

