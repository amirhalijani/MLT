# افزودن محتوای درس

برای هر درس یک فایل MDX در مسیر زیر بسازید:

`content/<book-slug>/<chapter-slug>.mdx`

نام `chapter-slug` همان خروجی تابع `slugify` برای عنوان انگلیسی فصل است. نمونه:
`content/convex-optimization/convex-sets.mdx`

## ساختار پیشنهادی

```mdx
## تعریف مجموعه محدب

متن توضیحی فارسی...

<Definition title="تعریف ۱.۱ — مجموعه محدب">
یک مجموعه ...
</Definition>

## ترکیب‌های محدب

فرمول نمایشی:

$$
\theta x + (1-\theta)y, \qquad 0\leq\theta\leq 1.
$$

<Theorem title="قضیه ۱.۱">
صورت قضیه...
</Theorem>

<Proof>
اثبات...
</Proof>

<Note title="نکته">
توضیح تکمیلی...
</Note>
```

کامپوننت‌های پشتیبانی‌شده: `Definition`, `Theorem`, `Lemma`, `Proposition`, `Corollary`, `Proof`, `Note`.

برای هدینگ‌های سطح دوم و سوم از `##` و `###` استفاده کنید تا فهرست مطالب خودکار ساخته شود. فرمول‌ها با `remark-math` و `rehype-katex` رندر می‌شوند.

**استاندارد محتوایی:** شماره فصل/قضیه/معادله و ارجاع صفحه را فقط پس از تطبیق با نسخه مشخص منبع درج کنید. متن فعلی قالب، جایگزین بررسی کتاب نیست.
