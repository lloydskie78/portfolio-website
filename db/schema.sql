create table if not exists events (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  type text not null,
  label text,
  path text not null,
  referrer_host text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  country text,
  region text,
  city text,
  latitude real,
  longitude real,
  device text not null,
  browser text,
  os text,
  visitor_hash text not null
);
create index if not exists events_created_at on events (created_at);
create index if not exists events_visitor on events (visitor_hash, created_at);

create table if not exists login_attempts (
  visitor_hash text not null,
  created_at timestamptz not null default now()
);
