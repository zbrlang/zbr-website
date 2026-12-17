# onEntitlementCreate

Fires when a user or server gets an entitlement to one of your SKUs, such as a purchase or a subscription. Entitlement fields are read with `Zoption{key}`.

## When it fires

Entitlement is created


## Available Context Variables

| Variable | Description |
| :--- | :--- |
| author_id | User ID the entitlement belongs to, if any |
| username | Empty |
| channel_id | Empty |
| guild_id | Guild ID, if the entitlement belongs to a server |
| message | Empty. Zoption keys: skuID, kind (e.g. Purchase), deleted, startsAt, endsAt |
| trigger_message_id | Entitlement ID |

