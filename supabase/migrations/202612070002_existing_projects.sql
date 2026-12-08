-- Import the three projects from the redesign branch. Asset keys resolve to bundled screenshots.
insert into public.portfolio_projects (id, slug, draft) values
  ('62250000-0000-4000-8000-000000000001', 'campusnest', $project${
  "title": "CampusNest",
  "category": "Student housing",
  "summary": "Students can compare rooms by location, room type, and rent before they contact an agent.",
  "story": [
    {
      "title": "The problem",
      "body": "Looking for a room means comparing prices, locations, and different types of housing. CampusNest gives students one place to search without creating an account."
    },
    {
      "title": "What students can do",
      "body": "Listing pages bring photos, prices, and property details together. Signed-in students can save listings, contact an agent, or report suspicious listings. Students arrange inspections and negotiate rent directly with the agent."
    },
    {
      "title": "How listings are reviewed",
      "body": "Agents can manage their own listings after their identity has been checked. The team can also review reports that students send in."
    }
  ],
  "technologies": [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Supabase"
  ],
  "cover": {
    "asset": {
      "kind": "bundled",
      "key": "campusnest"
    },
    "alt": "The CampusNest homepage with accommodation filters for area, property type, and annual rent",
    "caption": "The public CampusNest homepage and housing search filters."
  },
  "screenshots": [],
  "videoUrl": "",
  "liveUrl": "https://campus-nest-alpha-two.vercel.app",
  "repositoryUrl": "https://github.com/cyberstar2403/CampusNest",
  "mediaNote": ""
}$project$::jsonb),
  ('62250000-0000-4000-8000-000000000002', 'sql-injection-training-lab', $project${
  "title": "SQL Injection Training Lab",
  "category": "Website safety",
  "summary": "In a practice exercise, I found a sign-in flaw that let me open a different account.",
  "story": [
    {
      "title": "Why it matters",
      "body": "On a real website, a flaw like this could let someone read private information or act as another person."
    },
    {
      "title": "How to prevent it",
      "body": "Treat everything typed into the sign-in form as data. Check that the site always rejects wrong usernames and passwords."
    }
  ],
  "technologies": [],
  "cover": null,
  "screenshots": [],
  "videoUrl": "",
  "liveUrl": "",
  "repositoryUrl": "",
  "mediaNote": "A screenshot from the exercise is pending."
}$project$::jsonb),
  ('62250000-0000-4000-8000-000000000003', 'cybers-studio-advert', $project${
  "title": "Cyber’s Studio Advert",
  "category": "Short video",
  "summary": "I used AI to make a short promotional video for Cyber’s Studio.",
  "story": [],
  "technologies": [],
  "cover": null,
  "screenshots": [],
  "videoUrl": "",
  "liveUrl": "",
  "repositoryUrl": "",
  "mediaNote": "The video isn’t available here yet."
}$project$::jsonb);

insert into public.portfolio_published (project_id, slug, content, draft_revision)
select id, slug, draft, draft_revision from public.portfolio_projects
where id in ('62250000-0000-4000-8000-000000000001', '62250000-0000-4000-8000-000000000002', '62250000-0000-4000-8000-000000000003');

update public.portfolio_homepage set featured = array['62250000-0000-4000-8000-000000000001'::uuid, '62250000-0000-4000-8000-000000000002'::uuid, '62250000-0000-4000-8000-000000000003'::uuid] where singleton;
