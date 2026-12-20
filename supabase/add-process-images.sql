-- Run once in Supabase SQL Editor to enable the three collaboration-step images
-- on an existing Plixo database. The setup.sql file already includes this
-- section constraint for fresh installations.

alter table public.homepage_images
  drop constraint if exists homepage_images_section_check;

alter table public.homepage_images
  add constraint homepage_images_section_check
  check (section in ('service', 'portfolio', 'process'));

insert into public.homepage_images
  (key, section, title, type, image_path, alt_text, sort_order)
values
  ('process-01', 'process', 'ثبت نیاز پروژه', 'مراحل همکاری', 'process/01-brief.webp', 'مرحله اول همکاری: ثبت نیاز پروژه', 1),
  ('process-02', 'process', 'طراحی و اجرا', 'مراحل همکاری', 'process/02-creation.webp', 'مرحله دوم همکاری: طراحی و اجرای پروژه', 2),
  ('process-03', 'process', 'تحویل نهایی', 'مراحل همکاری', 'process/03-delivery.webp', 'مرحله سوم همکاری: تحویل پروژه', 3)
on conflict (key) do update set
  section = excluded.section,
  title = excluded.title,
  type = excluded.type,
  image_path = excluded.image_path,
  alt_text = excluded.alt_text,
  sort_order = excluded.sort_order,
  is_published = true;
