-- 个人网站 · 公开留言板（Supabase）
-- 在 Supabase Dashboard → SQL Editor 里整段执行一次即可。
-- 注意：执行前请关闭浏览器的网页自动翻译，否则代码会被翻译成中文导致语法错误。
--
-- 权限设计：
--   · 所有访客（anon）可读公开列：id / created_at / name / text / reply / replied_at
--   · 所有访客（anon）可插入：name / text / contact
--   · contact（联系方式）任何人都读不到，只能在 Table Editor 里由站主查看
--   · 匿名访客不能改、不能删；站主在 Table Editor 里填 reply 即完成回复

create table if not exists public.guestbook (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 20),
  text text not null check (char_length(btrim(text)) between 1 and 140),
  contact text check (contact is null or char_length(contact) <= 60),
  reply text check (reply is null or char_length(reply) <= 280),
  replied_at timestamptz
);

alter table public.guestbook enable row level security;

drop policy if exists "guestbook public read" on public.guestbook;
create policy "guestbook public read" on public.guestbook
  for select to anon using (true);

drop policy if exists "guestbook public insert" on public.guestbook;
create policy "guestbook public insert" on public.guestbook
  for insert to anon
  with check (
    char_length(btrim(name)) between 1 and 20
    and char_length(btrim(text)) between 1 and 140
    and (contact is null or char_length(contact) <= 60)
  );

-- 站主在后台填 reply 时自动记录回复时间
create or replace function public.guestbook_touch_reply()
returns trigger language plpgsql as $$
begin
  if new.reply is distinct from old.reply then
    new.replied_at := case
      when new.reply is null or btrim(new.reply) = '' then null
      else now()
    end;
  end if;
  return new;
end $$;

drop trigger if exists trg_guestbook_reply on public.guestbook;
create trigger trg_guestbook_reply
  before update on public.guestbook
  for each row execute function public.guestbook_touch_reply();

-- 最小权限：先收回默认权限，再只放开需要的列
revoke all on table public.guestbook from public, anon, authenticated;
grant select (id, created_at, name, text, reply, replied_at) on table public.guestbook to anon;
grant insert (name, text, contact) on table public.guestbook to anon;

-- 留一条站主欢迎语（表为空时才插入，可重复执行）
insert into public.guestbook (name, text)
select '彭栩', '欢迎来到我的小站！有任何想法都可以留言交流～'
where not exists (select 1 from public.guestbook);
