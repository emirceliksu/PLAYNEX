-- Online status for friends: last_seen_at is refreshed at most once a minute while a player is
-- signed in, and show_online lets a player hide it.
alter table users
    add column last_seen_at timestamptz,
    add column show_online boolean not null default true;
