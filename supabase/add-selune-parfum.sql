-- Add SÉLUNE Maison de Parfum to the portfolio projects.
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
  'aaaaaaaa-aaaa-4aaa-8aaa-000000000007',
  'SÉLUNE — متجر عطور فاخر بتجربة تفاعلية',
  'متجر عطور فاخر يتيح للزائر استكشاف الزجاجات ونوتات كل عطر وسعره من خلال تجربة تفاعلية.',
  'متجر SÉLUNE للعطور، صُمم ليمنح الزائر فرصة استكشاف العطور والتعرّف عليها بدل الاكتفاء بمشاهدة صور ثابتة. تعرض الواجهة زجاجات العطور على قوس منحنٍ، مع إبراز الزجاجة الموجودة في المنتصف. وباستخدام السحب أو الأسهم أو النقاط، تتحرك الزجاجات على القوس ويتغير معها اسم العطر ونوتاته وسعره ولون الخلفية. وتستكمل التجربة بأقسام لمجموعة العطور، ونوتاتها، وتركيبتها، ومعرضها، والأتيليه ومراحل صناعة العطر، إلى جانب متجر يضم أدوات للبحث والفلترة وصفحات تفصيلية للعطور والمفضلة والسلة وإتمام الطلب.',
  'متجر عطور إلكتروني',
  'https://ahljxwyrildoahkfeagb.supabase.co/storage/v1/object/sign/projects_images/selune-parfum.png?token=eyJraWQiOiJjMGYzOTI2OS1kOTZiLTRlMGEtYTkyYi00ZjNmMDQwNzkyMzEiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJwcm9qZWN0c19pbWFnZXMvc2VsdW5lLXBhcmZ1bS5wbmciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk3NDM5MzE5LCJleHAiOjI0MjgxNTkzMTl9.lNBs2uDh6nWmDrHcxV3mGef-C_W1KAVm5_09EcTpSZqNjlTbiC1HKhKk15klVj6DrKhC9H8iUGmZmTJ_CUSHCg',
  'https://selune-parfum.vercel.app/',
  '',
  'selune-parfum',
  true,
  true,
  2,
  'SÉLUNE — Maison de Parfum',
  '8 أيام',
  'تصميم تجربة المستخدم وتطوير المتجر',
  ARRAY[
    'Next.js',
    'React',
    'TypeScript',
    'Vercel',
    'next/image',
    'Responsive Design',
    'Interactive UI'
  ],
  ARRAY[
    'واجهة تعرض زجاجات العطور على قوس منحني، مع إبراز الزجاجة في المنتصف وتصغير الزجاجات المحيطة وإمالتها',
    'استكشاف الزجاجات بالسحب مع حركة سلسة تستمر بعد تركها، والانتقال إلى صفحة العطر عند الضغط على الزجاجة المحددة',
    'تحديث اسم العطر ونوتاته وسعره والعدّاد ولون الخلفية مع التنقل بين العطور',
    'مجموعة عطور مركزة، تعرض كل بطاقة فيها العائلة العطرية والنوتات والسعر',
    'قسم تفاعلي لنوتات العطر عبر ثلاث مراحل، مع صورة مختلفة لكل مرحلة وإمكانية التنقل بالتمرير أو بالنقاط',
    'قسم لتركيبة العطر يعرض قوة كل مكوّن وثبات العطر وفوحانه',
    'معرض للعطور مع فلترة حسب العائلة العطرية، وقسم للأتيليه ومراحل صناعة العطر',
    'متجر يتيح الفلترة حسب العائلة العطرية والبحث والترتيب، بقوائم منسدلة متناسقة مع تصميم الموقع',
    'صفحة تفصيلية لكل عطر تتضمن اختيار الحجم والكمية والنوتات والتركيبة وطريقة الاستخدام والتقييمات والعطور المشابهة',
    'حركة تضيف صورة العطر إلى السلة بصرياً وتحدّث عدّادها عند وصولها',
    'قائمة للمفضلة وسلة شراء وصفحة لإتمام الطلب، مع ملخص ثابت بجانب البيانات على الشاشات الكبيرة وأسفل المنتجات على الهاتف',
    'قائمة تنقل بملء الشاشة مع البحث، وتصميم متجاوب وتمرير طبيعي لا يتوقف عند الواجهة',
    'صور محسّنة لأحجام الشاشات المختلفة مع التحميل الكسول للمساعدة في سرعة الموقع'
  ],
  'بدأنا من فكرة أن يستكشف الزائر العطور بنفسه، فصممنا الواجهة على شكل قوس يضع الزجاجة المختارة في مركز الاهتمام، مع تمييز كل عطر بلونه وغطائه واسمه. رتبنا الأقسام لترافق رحلة الزائر من مجموعة العطور إلى النوتات والتركيبة والمعرض والأتيليه، ثم المتجر وصفحات العطور والسلة وإتمام الطلب. بُني الموقع باستخدام Next.js وReact وTypeScript، وأضفنا تفاعلات تخدم التجربة، مثل التنقل بين الزجاجات بالسحب، وتغيير الصور مع مراحل النوتات، وانتقال صورة المنتج إلى السلة. وراعينا أن تظل الحركة خفيفة وأن يبقى التمرير طبيعياً على الهواتف.',
  'عرض صورة العطر وسعره وحدهما لا يساعد الزائر دائماً على فهم الفروق بين العطور أو التعرّف على نوتاتها وتركيبتها قبل الاختيار. كما قد تؤثر كثرة الحركة في بعض المواقع سلباً على التصفح عبر الهاتف أو تجعل التمرير غير مريح.',
  'جعلنا الواجهة نفسها وسيلة لاكتشاف العطور؛ فيتنقل الزائر بين الزجاجات ويرى الاسم والنوتات والسعر تتغير معها، ثم يجد شرحاً للنوتات والتركيبة والثبات والفوحان في صفحة كل عطر. وصممنا الحركة لتكون سلسة وخفيفة، مع صور محسّنة لأحجام الشاشات المختلفة، لتبقى التجربة واضحة ومريحة على الهاتف والكمبيوتر.',
  '2026-12-16T10:00:00.000Z'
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

-- Keep Sana first, SÉLUNE second, and normalize the remaining projects
-- so every position is unique.
WITH ranked_projects AS (
  SELECT
    id,
    ROW_NUMBER() OVER (
      ORDER BY
        CASE
          WHEN slug = 'sana-clinics' THEN 0
          WHEN slug = 'selune-parfum' THEN 1
          ELSE 2
        END,
        CASE
          WHEN slug IN ('sana-clinics', 'selune-parfum') THEN 0
          ELSE display_order
        END,
        created_at DESC
    ) AS display_position
  FROM public.projects
)
UPDATE public.projects AS p
SET display_order = ranked_projects.display_position
FROM ranked_projects
WHERE p.id = ranked_projects.id;
