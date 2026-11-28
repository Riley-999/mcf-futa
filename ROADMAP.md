# Roadmap

Features are added to the navbar only once they work end to end.

## Needs Supabase (Solomon)
- Testimony wall: table `testimonies` (name optional, body, approved bool, created_at). Public read of approved rows only.
- Ask the Exco: table `questions` (body, answer nullable, created_at). Anonymous insert, exco answers.
- New member welcome wall: table `new_members`.
- Prayer wall: visibility still undecided (public or prayer unit only). Needs auth if restricted.
- Academic prayer wall, course resources (needs file storage), exam countdown dates.
- Announcements: general secretary posts. Needs a simple admin login.
- Member spotlight, This Week in MCF, devotionals: need an admin login to publish.
- Verse of the day: currently a fixed list of 7 in `src/data/verses.js`. Move to a table or Bible API.

## Needs content from the fellowship
- Venue, contact email and social links. Nothing is shown until confirmed.
- Founders wall: names and photos of past presidents.
- Venue, contact email and social links.
