-- Players a player has blocked. Blocking removes any friendship or request between the two,
-- and the blocked player can no longer send friend requests to the blocker.
create table player_blocks (
    blocker_id uuid not null references users (id) on delete cascade,
    blocked_id uuid not null references users (id) on delete cascade,
    created_at timestamptz not null default now(),
    primary key (blocker_id, blocked_id),
    constraint player_blocks_not_self check (blocker_id <> blocked_id)
);

create index player_blocks_blocked_idx on player_blocks (blocked_id);
