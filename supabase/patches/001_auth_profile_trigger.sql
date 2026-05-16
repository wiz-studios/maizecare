create or replace function maizecare.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = maizecare, public
as $$
begin
  insert into maizecare.profiles (id, full_name, email, phone, county, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    coalesce(new.raw_user_meta_data ->> 'county', ''),
    coalesce((new.raw_user_meta_data ->> 'role')::maizecare.user_role, 'FARMER'::maizecare.user_role)
  )
  on conflict (id) do update set
    full_name = excluded.full_name,
    email = excluded.email,
    phone = excluded.phone,
    county = excluded.county,
    role = excluded.role,
    updated_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_maizecare on auth.users;
create trigger on_auth_user_created_maizecare
after insert on auth.users
for each row execute function maizecare.handle_new_user();
