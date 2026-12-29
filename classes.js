/* ===== EVERY CLASS'S SETTINGS, IN ONE PLACE =====
   This is the file you edit. The Home page, the class pages, the task pages, the exit ticket page
   and the video page all read it, so a change here shows up everywhere.
   The order here is the order of the buttons on the Home page and in the top menu.

   Settings each class can have:
     key / file / icon / name   - the class's ID, its page, and its menu button
                                  (file can be a full web address for a button that opens another site)
     TITLE, SUBTITLE            - the big title and the line under it
     CSV_URL                    - the "Publish to web" CSV link for the sheet's Student View tab (blank = "coming soon")
     WARMUP_APP                 - the class's warm-up page (each day's Warm Up opens it with that warm-up picked)
     CHECKIN_FORM               - the class's exit ticket form (the same form every day)
     APPS                       - a study app for each unit's performance task, matched against the unit name
     LABELS                     - checklist wording, e.g. { task: "Today's task", practicePrefix: 'Textbook: ' }
                                  and the side box's wording: study (its title), pastPT, earlierPT, appSoon
     CARRY_TASK: true           - a day with no Essential Task shows the previous day's
     FALL_YEAR                  - the year the school year starts (dates from July on are this year)
     TASKS_CSV                  - the "Publish to web" CSV link for the sheet's Tasks tab. When it's set, each Essential Task
                                  button opens task.html: the task's description, its upload form and an Essential Tasks box.
                                  The Calendar's Essential Task cells can then hold just the task's ID (4b, PT4).
     UNITS_CSV                  - the "Publish to web" CSV link for the sheet's Units tab (one row per unit: name, question,
                                  What / Why / How, Fall Start, Spring Start). When it's set, it replaces unit header rows.
     SUBMIT_FORM                - one Google Form for turning in every task (email, which task, share link).
                                  When it's set, every task page's Turn it in button opens this form instead of the
                                  Form Link on the Tasks tab. Blank = each task's own Form Link.
     SUBMIT_TASK_ENTRY          - the form's "Which task" question ID (like 'entry.123456789'), so the form opens with
                                  the task already picked. The setup script prints it. Blank = students pick it themselves.
     PAST_AS_LINKS: true        - past performance tasks show as a list of links, with no Past card
     SEMESTER_CLASS: true       - the side box only lists this semester's performance tasks and their apps
     HIDDEN: true               - hides the class's button on the Home page and in the top menu.
                                  The page still works at its address.
                                  Delete the line (or set it to false) to bring the button back.
*/
window.CLASSES = [
  {
    key: 'math2', file: 'math2.html', icon: '➗', name: 'Math 2',
    TITLE: 'Math 2',
    CSV_URL: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQelJp9R95FwavTfcew_juMSE6nhqAzJcpArV7Vb0VO37QdrbCQ2E1Z5imUbnMgcs0LUM6l0CpcvCO2/pub?gid=1341448792&single=true&output=csv',
    WARMUP_APP: 'https://dladunlea.github.io/Math2_Warmup/',
    CHECKIN_FORM: 'https://docs.google.com/forms/d/13-LIJsDsXHTsZo4kMr7DYieKcdkDgoZtaQPHKgOnibc/viewform',
    SEMESTER_CLASS: true,   // the Study box only shows this semester's tests (fall tests now live on the Math 2 Intervention site)
    APPS: [
      // Spring tests: add each study app here as it's built, e.g.
      // { match: /CP3 Unit 2/, name: 'Inequalities and Linear Programming', url: 'https://dladunlea.github.io/Math2_Intervention/...' },
      // Fall tests (only show in the fall)
      { match: /CP2 Unit 3\b/, name: 'Coordinate Methods',   url: 'https://dladunlea.github.io/Math2_Intervention/coordinate-methods/' },
      { match: /CP2 Unit 5\b/, name: 'Non-Linear Functions', url: 'https://dladunlea.github.io/Math2_Intervention/nonlinear-functions/' },
      { match: /CP2 Unit 7\b/, name: 'Trigonometry',         url: 'https://dladunlea.github.io/Math2_Intervention/trigonometry/' },
      { match: /CP2 Unit 8\b/, name: 'Probability Models',   url: 'https://dladunlea.github.io/Math2_Intervention/probability-models/' },
      { match: /CP3 Unit 1 \(Lessons 1 & 2\)/, name: 'Logic & Proofs',       url: 'https://dladunlea.github.io/Math2_Intervention/logic-and-proofs/' },
    ],
  },
  {
    // A button only: it opens the Math 2 Intervention study app site (no class page of its own)
    key: 'intervention', file: 'https://dladunlea.github.io/Math2_Intervention/', icon: '🎯', name: 'Math 2 Intervention',
  },
  {
    key: 'math3', file: 'math3.html', icon: '📐', name: 'Math 3',
    HIDDEN: true,   // button hidden; the page still works at its address
    TITLE: 'Math 3',
    CSV_URL: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTO2yY_9alysCwviNNky1NMj-WE5AepI4jQ8DnubslfUy__7HY_gBjTpaC8kNUUu6ySTANUD5iCy3Il/pub?gid=1341448792&single=true&output=csv',
    WARMUP_APP: 'https://dladunlea.github.io/Math3_Warmup/',
    CHECKIN_FORM: 'https://docs.google.com/forms/d/e/1FAIpQLSdSmpVoPR10jFxmGMBq6fkz9VxTZdis9KwMKugSr9P8MS8MXw/viewform',
    APPS: [
      // Add a study app for each test as it's built, e.g.
      // { match: /CP3 Unit 6/, name: 'Circles', url: 'https://dladunlea.github.io/Circles/' },
    ],
  },
  {
    key: 'physics', file: 'physics.html', icon: '🔬', name: 'Physics',
    TITLE: 'Physics of the Human Body',
    CSV_URL: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQQLUiiW6Cxw6Xs0aGfVo6CDQ8c7iJ_mTaGrmLVzJobrkJRE6l_L0NnAMH_CxGLjAEo5Bn6puXLlqEi/pub?gid=1341448792&single=true&output=csv',
    WARMUP_APP: 'https://dladunlea.github.io/Physics_Warmup/',
    CHECKIN_FORM: 'https://docs.google.com/forms/d/e/1FAIpQLSduj7sW8lRFVLmec-krwWM9lquGiy2xbBv24jTihz0s9otoIQ/viewform',
    TASKS_CSV: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQQLUiiW6Cxw6Xs0aGfVo6CDQ8c7iJ_mTaGrmLVzJobrkJRE6l_L0NnAMH_CxGLjAEo5Bn6puXLlqEi/pub?gid=444000222&single=true&output=csv',
    UNITS_CSV: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQQLUiiW6Cxw6Xs0aGfVo6CDQ8c7iJ_mTaGrmLVzJobrkJRE6l_L0NnAMH_CxGLjAEo5Bn6puXLlqEi/pub?gid=777000111&single=true&output=csv',
    SUBMIT_FORM: 'https://docs.google.com/forms/d/e/1FAIpQLSe8beV0cnXeLp4Ow9g7n1wZAkp72I7zlqQVSumyUXmITKjh9Q/viewform',         // paste the Turn In form's link here (the one ending in /viewform)
    SUBMIT_TASK_ENTRY: 'entry.1871570021',   // paste the entry ID the setup script prints, like 'entry.123456789'
    // Each unit's portfolio: the Performance Tasks box opens a copy of that unit's master deck
    PAST_AS_LINKS: true,    // past performance tasks show only as a list of links
    SEMESTER_CLASS: true,   // the units repeat each semester, so the Performance Tasks box only lists this semester's
    APPS: [
      { match: /Topic 1\b/, name: 'Topic 1 Portfolio', url: 'https://docs.google.com/presentation/d/16g9FCD3dfFk0ybJVLIrDwCfDm5zUlG9S9K5mXrnVsdI/copy' },
      { match: /Topic 2\b/, name: 'Topic 2 Portfolio', url: 'https://docs.google.com/presentation/d/1JeUfIoeLiu01noSex0kpE9bI3GXxFm2x1S5eln4fgEc/copy' },
      { match: /Topic 3\b/, name: 'Topic 3 Portfolio', url: 'https://docs.google.com/presentation/d/1rF0DsJwqG3TDSnNi91D6kbJV21pVhEyUJaIcnRV5GJY/copy' },
      { match: /Topic 4\b/, name: 'Topic 4 Portfolio', url: 'https://docs.google.com/presentation/d/1LhK8V32VK0SvfZnrEXPuNlBdNGx8TN23WIvnf6_MfQw/copy' },
      { match: /Topic 5\b/, name: 'Topic 5 Portfolio', url: 'https://docs.google.com/presentation/d/12GvyzB4UAbAM6l_SGyJZaweCHHkSoZtCMIPqyR0Sohg/copy' },
      { match: /Topic 6\b/, name: 'Topic 6 Portfolio', url: 'https://docs.google.com/presentation/d/1feQEK2OeLFa4rA7YzaJNDKKZZYr_o_90jJnR7qXqxjE/copy' },
      { match: /Topic 7\b/, name: 'Topic 7 Portfolio', url: 'https://docs.google.com/presentation/d/1npdPDEje8cEG-wqHfpht3IX0JV_upHODK7UMDUPeVkw/copy' },
    ],
    LABELS: {
      task: 'Essential Task', practicePrefix: 'Textbook: ',
      study: '📝 Performance Tasks', pastPT: 'Past performance task', earlierPT: 'Past portfolios', appSoon: 'Portfolio coming soon.',
    },
    CARRY_TASK: true,
  },
  {
    key: 'advisory', file: 'advisory.html', icon: '🧑‍🏫', name: 'Advisory',
    HIDDEN: true,   // button hidden for now; delete this line to show it again
    TITLE: 'Advisory',
    LAYOUT: 'advisory',   // the Advisory layout: icebreaker, checklist, announcements, month calendar
    // Published CSV links for the Advisory sheet's tabs (Student View, Announcements, X-Block)
    CSV_URL:          'https://docs.google.com/spreadsheets/d/e/2PACX-1vS0ITiZXVKseWfm4-H42OjtRayinBfM2o6hb79NikRvEG5DO8U-GIlEEOmb05G4ODT5CUmawL8a7iBT/pub?gid=1&single=true&output=csv',
    ANNOUNCEMENTS_CSV:'https://docs.google.com/spreadsheets/d/e/2PACX-1vS0ITiZXVKseWfm4-H42OjtRayinBfM2o6hb79NikRvEG5DO8U-GIlEEOmb05G4ODT5CUmawL8a7iBT/pub?gid=2&single=true&output=csv',
    XBLOCK_CSV:       'https://docs.google.com/spreadsheets/d/e/2PACX-1vS0ITiZXVKseWfm4-H42OjtRayinBfM2o6hb79NikRvEG5DO8U-GIlEEOmb05G4ODT5CUmawL8a7iBT/pub?gid=3&single=true&output=csv',
    // Check email button: tries the Outlook app on the iPad, and opens Outlook on the web if the app doesn't open
    OUTLOOK_APP: 'ms-outlook://',
    OUTLOOK_WEB: 'https://outlook.office.com/mail/',
    // DLA TV comes from the sheet's Video column, so it stays live
  },
  {
    key: 'music', file: 'music.html', icon: '🎵', name: 'Music',
    HIDDEN: true,   // button hidden for now; delete this line to show it again
    TITLE: 'Music',
    CSV_URL: '',   // paste the sheet's CSV link here when it's ready
    // Put the day's task in a "Task" column on the sheet
    LABELS: { task: "Today's task", practicePrefix: 'Textbook: ' },
  },
];
