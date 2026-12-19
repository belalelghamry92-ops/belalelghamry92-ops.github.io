# حياتك في آية

قناة فيديوهات قصيرة، كل حلقة مبنية على آية: افتتاحية (hook)، سرد، موعظة، وكارت نهاية بالاسم واللوجو.

## الحلقات

| # | الحلقة | المدة | الصفحة | الفيديو |
|---|---|---|---|---|
| ١ | ويل للمطففين | ٢:٤٧ | [episodes/01-al-mutaffifin/](episodes/01-al-mutaffifin/) | لسه — مستنيين النسخة النهائية المعتمدة |

- صفحة الحلقة والمشغل جاهزين (`episodes/01-al-mutaffifin/index.html`)، وبس ناقص ملف الفيديو.
- صور الهوية: `assets/logo.png` (اللوجو من كارت النهاية) و`assets/ep01-poster.jpg` (بوستر الحلقة).

## إزاي تتحط الحلقة

1. ارفع ملف الفيديو (mp4) جوّه `episodes/01-al-mutaffifin/`.
2. في `episodes/01-al-mutaffifin/index.html` بدّل بلوك «الفيديو النهائي قريبًا» بمشغل:

```html
<video controls preload="metadata" playsinline poster="../../assets/ep01-poster.jpg">
  <source src="اسم-الملف.mp4" type="video/mp4">
</video>
```

- حدود جيت هاب: ١٠٠ ميجا للملف الواحد، والموقع كله ١ جيجا. فيديو ١٨.٦ ميجا 720p ماشي عادي.

## إزاي تتفتح

- من النت: <https://belalelghamry92-ops.github.io/hayatak-fi-aya/>
- الحلقة الأولى: <https://belalelghamry92-ops.github.io/hayatak-fi-aya/episodes/01-al-mutaffifin/>
