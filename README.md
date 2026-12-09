# ZOMBIE Admin Panel

پنل مستقل مدیریت ZOMBIE با رابط فارسی و واکنش‌گرا.

## انتشار پنل
1. محتوای این پوشه را در یک مخزن GitHub جداگانه آپلود کنید.
2. در Cloudflare Pages همان مخزن را متصل کنید.
3. Framework preset: Vite
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Root directory: `/`

## نکته مهم درباره اتصال
این نسخه رابط پنل و ذخیره محلی مرورگر را دارد. برای اینکه تغییرات از پنل به سایت عمومی منتقل شوند، باید Worker و D1 را هم راه‌اندازی کنید. فایل‌های پایه Worker و SQL در پوشه‌های `worker/` و `database/` قرار دارند. پس از Deploy کردن Worker، نشانی آن را در تنظیمات پنل وارد کنید.

## ساخت پایگاه داده
با Wrangler:
`wrangler d1 create zombie-db`
سپس schema را اجرا کنید:
`wrangler d1 execute zombie-db --file=database/schema.sql`

## تنظیمات Worker
در `worker/wrangler.toml` مقدار database_id را با شناسه دیتابیس خود جایگزین کنید. متغیر `ADMIN_PASSWORD` را به‌صورت Secret تنظیم کنید.

## Deploy کردن API
1. در Cloudflare یک D1 Database با نام `zombie-db` بسازید.
2. شناسه آن را در `worker/wrangler.toml` جایگزین `REPLACE_WITH_YOUR_D1_DATABASE_ID` کنید.
3. از پوشه `worker` دستور `wrangler d1 execute zombie-db --remote --file=../database/schema.sql` را اجرا کنید.
4. از همان پوشه `wrangler secret put ADMIN_PASSWORD` را اجرا و یک رمز طولانی و یکتا وارد کنید.
5. سپس `wrangler deploy` را اجرا کنید.
6. در پنل، آدرس Worker و همان رمز را در تنظیمات وارد کنید.

**محدودیت نسخه فعلی:** بخش‌های قابل ویرایش اصلی (متن‌ها، توکن، لینک‌ها، FAQ و Roadmap) به D1 ذخیره می‌شوند. آپلود دائمی فایل‌ها در R2، مدیریت تبلیغات/اعلان‌ها در D1 و اتصال خودکار سایت عمومی به API هنوز نیازمند توسعه مرحله بعد است. تا آن زمان داده‌های تبلیغ و اعلان فقط محلی هستند. این پنل را پیش از تنظیم رمز و API روی اینترنت عمومی به‌عنوان پنل امن عملیاتی استفاده نکنید.
