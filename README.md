# Machadka Al-Misbaax — Website

Website responsive ah oo loogu talagalay Machadka Al-Misbaax. Waxaa lagu dhisay Next.js (App Router), JavaScript, CSS iyo Supabase.

## Waxa ku jira
- Home page leh hero, xayeysiin, adeegyo iyo sawirrada kutubta manhajka.
- Sawirrada shanta kitaab oo ku jira `public/books/`; sawirka Ash-Shaatibiyyah ayaa lagu muujiyey Hero section-ka.
- Farta Carabiga Hero section-ka waxaa loo beddelay Aref Ruqaa, cabbirkeedana waa la weyneeyey.
- Adeegyada, Nagu Saabsan iyo Kutubta pages.
- Foomka isdiiwaangelinta ardayda.
- Student signup/login iyo student dashboard.
- Admin dashboard: codsiyada, xaadirista iyo dhibcaha/goal-ka billaha ah.
- Jadwalka Sabti–Arbaco; Khamiis iyo Jimco fasax.
- WhatsApp button +254795771818 oo leh animation.
- SEO metadata gaar ah bog kasta oo dadweyne, Open Graph, canonical URLs, sitemap.xml iyo robots.txt. Bogagga maamulka/gelitaanka dashboard-ka waa noindex.
- Supabase schema iyo Row Level Security policies.

## 1. Ku rakib Windows (PowerShell)
1. Fur folder-ka `al-misbaah-institute` gudaha VS Code ama PowerShell.
2. Hubi in terminal-ku ku jiro folder-ka uu yaallo `package.json`.
3. Ku rakib packages-ka:
```powershell
npm.cmd install
```
4. Samee `.env.local` adigoo nuqul ka sameynaya tusaalaha:
```powershell
Copy-Item .env.example .env.local
```
5. `.env.example` hore ayaa loogu buuxiyey URL-ga iyo Publishable key-ga aad bixisay; nuqulka `.env.local` sida uu yahay ayuu ku shaqaynayaa. Ha gelin Secret key.
6. Bilaaw website-ka:
```powershell
npm.cmd run dev
```
7. Browser-ka ka fur http://localhost:3000

Haddii `next is not recognized` kuu soo baxo, hubi inaad marka hore ku guulaysatay `npm.cmd install` gudaha folder-ka saxda ah. Ha qorin fariinta qaladka sidii amar.

## 2. Supabase
1. Fur Supabase project-kaaga.
2. Tag SQL Editor.
3. Ku dheji oo orod `supabase/schema.sql`.
4. Authentication > Providers: xaqiiji Email provider inuu shaqaynayo.
5. Authentication > URL Configuration: Site URL ku qor `http://localhost:3000`, Redirect URLs-na ku dar `http://localhost:3000/**` iyo domain-ka Vercel marka la helo.
6. `.env.local` ku qor xogta mashruucaaga cusub (ha isticmaalin xogtii mashruuc hore):
```env
NEXT_PUBLIC_SUPABASE_URL=https://tzynedgipplsiawsyzsy.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_Djjtl-1xp3Gmncs-mKx38g_CvYuVB6A
NEXT_PUBLIC_WHATSAPP_NUMBER=254795771818
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
Ka qaado URL iyo Publishable key gudaha Supabase > Project Settings > API. Publishable key waa la isticmaali karaa browser-ka; **ha gelin Secret key ama service_role key**.
Publishable key-ga waxaa loogu talagalay browser-ka. **Ha gelin service_role/secret key gudaha frontend ama GitHub.**

### Muhiim: samee admin
1. Marka hore iska samee akoonkaaga ardayga adigoo adeegsanaya `/signup`.
2. Supabase SQL Editor ku orod (email-kaaga ku beddel):
```sql
update public.profiles
set role = 'admin'
where email = 'YOUR_ADMIN_EMAIL';
```
Ha siin qof kale admin role ilaa aad ku kalsoon tahay.

## 3. Hubinta lint
```powershell
npm.cmd run lint
```

## 4. GitHub
```bash
git init
git add .
git commit -m "Initial Al-Misbaax website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/al-misbaah-institute.git
git push -u origin main
```

## 5. Vercel
1. Gal Vercel oo import garee GitHub repository-ga.
2. Framework: Next.js.
3. Project Settings > Environment Variables ku dar afarta `NEXT_PUBLIC_...` ee kore, adigoo isticmaalaya URL-ga iyo publishable key-ga mashruucaaga.
4. Deploy.
5. Supabase Authentication URL Configuration ku dar Vercel production URL-ka.

## Waxyaabaha wali u baahan in machadku xaqiijiyo
- Cinwaanka saxda ah iyo email-ka rasmiga ah.
- Sawirrada ardayda: ku beddel sawirro machadka leeyahay ama sawirro oggolaansho laga haysto.
- Macluumaadka macallimiinta iyo shahaadooyinkooda.
- Xeerarka rasmiga ah ee Ijaazada, qiimaha, jadwalka iyo muddada koorsooyinka.
- Hubi in WhatsApp number-ku yahay lambarka saxda ah.

## Xusuusin farsamo
Foomka public enrollment requests wuu kaydiyaa codsiga. Ardaygu wuxuu akoon ka samaysan karaa `/signup`, kadibna codsiga koorsada wuxuu ka diraa `/register`. Student dashboard-ku wuxuu u baahan yahay Supabase Auth account; maamulka ayaa kadib codsiga u rogi kara arday oo u samayn kara enrollment. Ijaazah table waa diyaar database-ka, balse qaybta daabacaadda shahaadada/PDF waxay u baahan tahay in lagu daro marka la xaqiijiyo naqshadda iyo habraaca machadka.

## Xusuusin ZIP 4
ZIP 4 wuxuu kala saaray gelitaanka ardayga iyo maamulka, wuxuuna ku daray hubinta doorka. Hero-ga Carabiga wuxuu ku fidsan yahay ballaca qaybta, jihadiisuna waa RTL; qoraalka Soomaaliga wuxuu ka hooseeyaa. `.env.local` laguma darin ZIP-ka; samee adigoo ka duulaya `.env.example`.
