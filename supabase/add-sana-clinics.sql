-- Add Sana Medical Complex to the portfolio projects.
-- Run this file in the Supabase SQL Editor after /supabase/schema.sql.
-- ON CONFLICT keeps this script safe to run more than once.

INSERT INTO public.projects (
  id,
  title,
  short_description,
  description,
  category,
  image_url,
  project_url,
  github_url,
  slug,
  featured,
  published,
  display_order,
  client_name,
  duration,
  role,
  technologies,
  features,
  build_process,
  problem,
  solution,
  created_at
) VALUES (
  'aaaaaaaa-aaaa-4aaa-8aaa-000000000006',
  'مجمع عيادات سَنا — عناية طبية تحت سقف واحد',
  'موقع طبي عربي وإنجليزي بيعرّفك بعيادات الأسنان والجلدية، وبيسهّل عليك تختار العيادة وتحجز موعدك.',
  'موقع مجمع عيادات سَنا الطبي في الرياض، معمول عشان يعرّف المراجع على خدمات الأسنان والجلدية من غير ما يحس إنه تايه وسط تفاصيل طبية كتير. التجربة بتجمع معلومات العيادات والأطباء وخطوات الحجز في مكان واحد، مع صفحات متخصصة للأسنان العامة والتجميلية، وزراعة الأسنان، وتقويم الأسنان، والجلدية. الموقع متاح بالعربي والإنجليزي، وكل لغة ليها تجربة مناسبة لاتجاه الكتابة وطريقة التصفح.',
  'موقع طبي تعريفي',
  'https://sanaclinics.vercel.app/images/sana-dental-suite.jpg',
  'https://sanaclinics.vercel.app/',
  '',
  'sana-clinics',
  true,
  true,
  1,
  'مجمع عيادات سَنا الطبي — الرياض',
  'غير محدد',
  'تصميم تجربة المستخدم وتطوير الموقع',
  ARRAY[
    'Next.js',
    'React',
    'Vercel',
    'Arabic & English',
    'RTL & LTR',
    'Responsive Design',
    'Interactive UI'
  ],
  ARRAY[
    'نسختان عربي وإنجليزي مع دعم اتجاه الكتابة من اليمين لليسار ومن اليسار لليمين',
    'صفحات مستقلة للأسنان العامة والتجميلية، وزراعة الأسنان، وتقويم الأسنان، والجلدية',
    'معلومات واضحة عن الأطباء والتخصصات والخدمات وخطوات الحجز',
    'رحلة تفاعلية بتشرح مراحل زراعة الأسنان، مع تجميع بصري لأجزاء الزراعة أثناء التمرير',
    'مقارنات تفاعلية قبل وبعد في صفحات الزراعة والتقويم والجلدية',
    'دليل تفاعلي يساعد الزائر يحدد المشكلة أو الحالة اللي عايز يعرف عنها',
    'اختيار بين أنواع التقويم، وأسئلة سريعة تساعد على استكشاف خيارات الزراعة',
    'نماذج حجز واستشارة وروابط تواصل مباشرة بالواتساب',
    'تصميم هادي ومتجاوب يسهّل قراءة المحتوى والتنقل بين العيادات على الموبايل'
  ],
  'بدأنا من احتياج الزائر إنه يفهم الفرق بين العيادات ويعرف الخطوة الجاية من غير ضغط أو وعود طبية مبالغ فيها. رتبنا المحتوى في صفحات مستقلة لكل تخصص، وخلّينا شرح الإجراءات ومراحل الزيارة واضح وقريب من الناس. التجربة مبنية بـ Next.js وReact، ومتاحة بالعربي والإنجليزي مع مراعاة اتجاه كل لغة، واتنشرت على Vercel. وضفنا تفاعلات بتخدم الفهم فعلاً: مقارنة قبل وبعد، أدلة اختيار بسيطة، ومراحل بصرية بتظهر مع التمرير.',
  'المعلومات الطبية ممكن تبقى متشعبة، والزائر ساعات مش بيبقى عارف يبدأ منين أو أنهي عيادة تناسب احتياجه. كمان عرض كل التخصصات في صفحة واحدة بيصعّب الوصول لتفاصيل الإجراء والطبيب وطريقة الحجز.',
  'جمعنا العيادات تحت سقف رقمي واحد، مع صفحة واضحة لكل تخصص ومعلومات عن الفريق الطبي وخطوات العلاج والحجز. التفاعلات البصرية بتشرح الخيارات والمراحل بشكل أبسط، والنسختان العربية والإنجليزية بتخلّوا تجربة الموقع مناسبة لزوار أكتر.',
  '2026-12-04T10:00:00.000Z'
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  description = EXCLUDED.description,
  category = EXCLUDED.category,
  image_url = EXCLUDED.image_url,
  project_url = EXCLUDED.project_url,
  github_url = EXCLUDED.github_url,
  featured = EXCLUDED.featured,
  published = EXCLUDED.published,
  display_order = EXCLUDED.display_order,
  client_name = EXCLUDED.client_name,
  duration = EXCLUDED.duration,
  role = EXCLUDED.role,
  technologies = EXCLUDED.technologies,
  features = EXCLUDED.features,
  build_process = EXCLUDED.build_process,
  problem = EXCLUDED.problem,
  solution = EXCLUDED.solution;

-- Keep Sana first and normalize the remaining projects so every position is unique.
WITH ranked_projects AS (
  SELECT
    id,
    ROW_NUMBER() OVER (
      ORDER BY
        CASE WHEN slug = 'sana-clinics' THEN 0 ELSE 1 END,
        CASE WHEN slug = 'sana-clinics' THEN 0 ELSE display_order END,
        CASE WHEN slug = 'sana-clinics' THEN created_at ELSE created_at END DESC
    ) AS display_position
  FROM public.projects
)
UPDATE public.projects AS p
SET display_order = ranked_projects.display_position
FROM ranked_projects
WHERE p.id = ranked_projects.id;
