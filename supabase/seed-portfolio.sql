-- Run once in Supabase > SQL Editor after uploading all 28 files
-- to Storage bucket "plixo-images" under folder "portfolio".
-- Expected filenames: service-01.jpg through service-28.jpg.
-- Safe to rerun: existing rows with the same key are updated.

insert into public.homepage_images
  (key, section, title, type, image_path, alt_text, sort_order, is_published)
values
  ('service-01', 'portfolio', 'طراحی سایت', 'DESIGN / WEB', 'portfolio/service-01.jpg', 'نمونه‌کار طراحی سایت از Plixo', 1, true),
  ('service-02', 'portfolio', 'طراحی سایت فروشگاهی', 'E-COMMERCE', 'portfolio/service-02.jpg', 'نمونه‌کار طراحی سایت فروشگاهی از Plixo', 2, true),
  ('service-03', 'portfolio', 'طراحی UI و UX', 'UI / UX', 'portfolio/service-03.jpg', 'نمونه‌کار طراحی UI و UX از Plixo', 3, true),
  ('service-04', 'portfolio', 'لوگو و هویت بصری', 'BRAND IDENTITY', 'portfolio/service-04.jpg', 'نمونه‌کار لوگو و هویت بصری از Plixo', 4, true),
  ('service-05', 'portfolio', 'طراحی پست و استوری', 'SOCIAL DESIGN', 'portfolio/service-05.jpg', 'نمونه‌کار طراحی پست و استوری از Plixo', 5, true),
  ('service-06', 'portfolio', 'چاپ و بسته‌بندی', 'PRINT / PACKAGING', 'portfolio/service-06.jpg', 'نمونه‌کار چاپ و بسته‌بندی از Plixo', 6, true),
  ('service-07', 'portfolio', 'پرزنتیشن شرکتی', 'PRESENTATION', 'portfolio/service-07.jpg', 'نمونه‌کار پرزنتیشن شرکتی از Plixo', 7, true),
  ('service-08', 'portfolio', 'برنامه‌نویسی اختصاصی', 'CUSTOM DEVELOPMENT', 'portfolio/service-08.jpg', 'نمونه‌کار برنامه‌نویسی اختصاصی از Plixo', 8, true),
  ('service-09', 'portfolio', 'توسعه وردپرس', 'WORDPRESS', 'portfolio/service-09.jpg', 'نمونه‌کار توسعه وردپرس از Plixo', 9, true),
  ('service-10', 'portfolio', 'اپلیکیشن موبایل', 'MOBILE APP', 'portfolio/service-10.jpg', 'نمونه‌کار اپلیکیشن موبایل از Plixo', 10, true),
  ('service-11', 'portfolio', 'فروشگاه آنلاین', 'ONLINE STORE', 'portfolio/service-11.jpg', 'نمونه‌کار فروشگاه آنلاین از Plixo', 11, true),
  ('service-12', 'portfolio', 'ربات تلگرام و مینی‌اپ', 'TELEGRAM / MINI APP', 'portfolio/service-12.jpg', 'نمونه‌کار ربات تلگرام و مینی‌اپ از Plixo', 12, true),
  ('service-13', 'portfolio', 'CRM اختصاصی', 'CUSTOM CRM', 'portfolio/service-13.jpg', 'نمونه‌کار CRM اختصاصی از Plixo', 13, true),
  ('service-14', 'portfolio', 'n8n و Workflow', 'WORKFLOW AUTOMATION', 'portfolio/service-14.jpg', 'نمونه‌کار n8n و Workflow از Plixo', 14, true),
  ('service-15', 'portfolio', 'ویدیو تبلیغاتی', 'ADVERTISING VIDEO', 'portfolio/service-15.jpg', 'نمونه‌کار ویدیو تبلیغاتی از Plixo', 15, true),
  ('service-16', 'portfolio', 'ریلز و ویدیو کوتاه', 'SHORT-FORM VIDEO', 'portfolio/service-16.jpg', 'نمونه‌کار ریلز و ویدیو کوتاه از Plixo', 16, true),
  ('service-17', 'portfolio', 'موشن گرافیک و CGI', 'MOTION / CGI', 'portfolio/service-17.jpg', 'نمونه‌کار موشن گرافیک و CGI از Plixo', 17, true),
  ('service-18', 'portfolio', 'عکاسی و تولید محتوا', 'PHOTO / CONTENT', 'portfolio/service-18.jpg', 'نمونه‌کار عکاسی و تولید محتوا از Plixo', 18, true),
  ('service-19', 'portfolio', 'مدیریت شبکه‌های اجتماعی', 'SOCIAL MEDIA', 'portfolio/service-19.jpg', 'نمونه‌کار مدیریت شبکه‌های اجتماعی از Plixo', 19, true),
  ('service-20', 'portfolio', 'تبلیغات و کمپین دیجیتال', 'DIGITAL CAMPAIGNS', 'portfolio/service-20.jpg', 'نمونه‌کار تبلیغات و کمپین دیجیتال از Plixo', 20, true),
  ('service-21', 'portfolio', 'سئو و استراتژی محتوا', 'SEO / CONTENT STRATEGY', 'portfolio/service-21.jpg', 'نمونه‌کار سئو و استراتژی محتوا از Plixo', 21, true),
  ('service-22', 'portfolio', 'کپی‌رایتینگ', 'COPYWRITING', 'portfolio/service-22.jpg', 'نمونه‌کار کپی‌رایتینگ از Plixo', 22, true),
  ('service-23', 'portfolio', 'تصاویر محصول با AI', 'AI PRODUCT VISUALS', 'portfolio/service-23.jpg', 'نمونه‌کار تصاویر محصول با AI از Plixo', 23, true),
  ('service-24', 'portfolio', 'ویدیو و آواتار هوشمند', 'AI VIDEO / AVATAR', 'portfolio/service-24.jpg', 'نمونه‌کار ویدیو و آواتار هوشمند از Plixo', 24, true),
  ('service-25', 'portfolio', 'چت‌بات و ایجنت هوشمند', 'AI CHATBOTS', 'portfolio/service-25.jpg', 'نمونه‌کار چت‌بات و ایجنت هوشمند از Plixo', 25, true),
  ('service-26', 'portfolio', 'اتوماسیون هوشمند', 'AI AUTOMATION', 'portfolio/service-26.jpg', 'نمونه‌کار اتوماسیون هوشمند از Plixo', 26, true),
  ('service-27', 'portfolio', 'ابزارهای اختصاصی AI', 'CUSTOM AI TOOLS', 'portfolio/service-27.jpg', 'نمونه‌کار ابزارهای اختصاصی AI از Plixo', 27, true),
  ('service-28', 'portfolio', 'مشاوره و پیاده‌سازی AI', 'AI CONSULTING', 'portfolio/service-28.jpg', 'نمونه‌کار مشاوره و پیاده‌سازی AI از Plixo', 28, true)
on conflict (key) do update set
  section = excluded.section,
  title = excluded.title,
  type = excluded.type,
  image_path = excluded.image_path,
  alt_text = excluded.alt_text,
  sort_order = excluded.sort_order,
  is_published = true;
