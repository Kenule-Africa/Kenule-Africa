-- Multiple waitlists in one table: TOMORROW and DeyPay.
-- An email may join each list once, so uniqueness moves from (email) to (event, email).
-- Safe to re-run: every step checks for the current state first.
begin;

alter table public.waitlist_subscribers
  drop constraint if exists waitlist_subscribers_email_unique;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'waitlist_subscribers_event_email_unique'
      and conrelid = 'public.waitlist_subscribers'::regclass
  ) then
    alter table public.waitlist_subscribers
      add constraint waitlist_subscribers_event_email_unique unique (event, email);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'waitlist_subscribers_event_known'
      and conrelid = 'public.waitlist_subscribers'::regclass
  ) then
    alter table public.waitlist_subscribers
      add constraint waitlist_subscribers_event_known check (event in ('tomorrow', 'deypay'));
  end if;
end;
$$;

-- The unique constraint's index covers (event, email); the existing
-- (event, created_at desc) index serves per-list listings and counts.

commit;
