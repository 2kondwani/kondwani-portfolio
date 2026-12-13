// Films for the Film tab's reel, one per slide, and screenplays below it.
// Credits come from the films' own posts and kondwaniphiri.com/projects.
//
// HOSTING A FILM ON THIS SITE: put the video in /videos (and a still for the
// poster), then set `src: 'videos/name.mp4'` and `poster: 'videos/name.jpg'`.
// The reel switches to its own player and reads the real shape from the file.
// Until then a slide plays the existing upload named in `fallback` (YouTube,
// Vimeo or Instagram). `rights` is a small ownership line under the slate.
//
// credits: [label, names]. An array of names puts one on each line; a third
// item, 'half', lets a short credit share its row with the next (use in pairs).

window.FILMS = [
  {
    id: 'last-stop',
    title: 'Last Stop',
    client: 'Short film',
    byline: 'Written & produced by Kondwani Phiri',
    role: 'Writer, producer & co-editor',
    when: 'Dec 2026',
    aspect: '16 / 9',
    src: null,
    poster: 'https://i.ytimg.com/vi/RT2bZeFFDLM/maxresdefault.jpg',
    fallback: { type: 'youtube', id: 'RT2bZeFFDLM', url: 'https://www.youtube.com/watch?v=RT2bZeFFDLM', label: 'Watch on YouTube' },
    summary:
      'A short film I wrote and produced for my CTPR 385 class at USC, and edited with Emmy Mercy. Filmed on location in Los Angeles.',
    rights: 'A USC School of Cinematic Arts student film. © 2026 University of Southern California.',
    credits: [
      ['Directed by', 'Sinan Yurday & Emmy Mercy', 'half'],
      ['Written & produced by', 'Kondwani Phiri', 'half'],
      ['Executive producers', 'Joselito Seldera & Pranav Dhilip', 'half'],
      ['Co-producer & 1st AD', 'Carson Davis', 'half'],
      ['Cast', ['Dylan Bissett as Tony', 'Bella Mills as Lyla', 'Lara Botha as Alaya', 'Carson Davis as Liam', 'Florence Hargitt as Jade']],
      ['Directors of photography', 'Bella Mills & Ben Flora', 'half'],
      ['Editors', 'Emmy Mercy & Kondwani Phiri', 'half'],
      ['Production design', 'Emmy Mercy & Sinan Yurday', 'half'],
      ['Location scouting', 'Emmy Mercy, Sinan Yurday & Kondwani Phiri', 'half'],
      ['Grip & gaffer', 'Lauren Tonsich & Bella Mills', 'half'],
      ['Sound & boom operator', 'Lauren Tonsich', 'half'],
      [
        'Music',
        [
          '“Heavy” by The Marías (Atlantic Records)',
          '“Wildflower” by Billie Eilish (Darkroom / Interscope Records)',
          '“Out of the Woods” by Taylor Swift (Big Machine Records)',
          '“Honesty” by Billy Joel (Columbia Records)',
          '“1, 2 Step” by Ciara feat. Missy Elliott (LaFace Records)',
        ],
      ],
      ['Special thanks', 'The Homeowners, USC School of Cinematic Arts Physical Production Office & FilmLA'],
    ],
  },
  {
    id: 'the-drama',
    title: 'The Drama',
    client: 'Scene remake',
    byline: 'Shot, directed & edited by Kondwani Phiri',
    role: 'Director, cinematographer & editor',
    when: 'Oct 2026',
    aspect: '16 / 9',
    src: null,
    poster: 'https://i.vimeocdn.com/video/2215768450-49bd2c22b5a5ec934bdf66749a72a36b86bcfc5546db188980be64b2039af25f-d_1280x720',
    fallback: { type: 'vimeo', id: '1238572455', url: 'https://vimeo.com/1238572455', label: 'Watch on Vimeo' },
    summary: 'A scene from The Drama, remade as a coverage assignment for my CTPR 385 class at USC. I shot, directed, and edited it.',
    rights:
      'All rights to The Drama are reserved by A24 and the film’s writer and director, Kristoffer Borgli. This remake is a student class exercise and is not affiliated with or endorsed by A24.',
    credits: [
      ['Shot, directed & edited by', 'Kondwani Phiri'],
      ['Starring', 'Emmy Mercy, Sunny Geiger, Douglas Bangura, Sinan Yurday & Madhav Raj'],
      ['Boom & camera operator', 'Madhav Raj'],
      ['Original film', 'The Drama, written & directed by Kristoffer Borgli · A24'],
    ],
  },
  {
    id: 'one-hundred',
    title: '100%',
    client: 'Nike',
    byline: 'A film by Abba Wada and Kondwani Phiri',
    role: 'Co-director & editor',
    when: 'Feb 2026',
    aspect: '9 / 16', // an Instagram reel
    src: null,
    poster: null,
    fallback: { type: 'instagram', id: 'DVRxD_ZEuOP', url: 'https://www.instagram.com/p/DVRxD_ZEuOP/', label: 'View on Instagram' },
    summary: 'A short-form ad piece for Nike I co-directed with a friend. Conceived, shot, and cut in a fast turnaround.',
    credits: [
      ['Directed by', 'Kondwani Phiri & Abba Wada'],
      ['Edited by', 'Kondwani Phiri'],
      ['Written by', 'Abba Wada'],
      ['Starring', 'Cate Hewitt & Abba Wada'],
      ['Color', 'filmboythefirst'],
      ['Music', 'Red Hot Chili Peppers'],
    ],
  },
  {
    id: 'last-lament',
    title: 'Last Lament',
    client: 'Short film',
    byline: 'Directed by Kondwani Phiri',
    role: 'Director',
    when: 'Apr 2025',
    aspect: '16 / 9',
    src: null,
    poster: 'https://i.ytimg.com/vi/sgLW7Bx0IWQ/maxresdefault.jpg',
    fallback: { type: 'youtube', id: 'sgLW7Bx0IWQ', url: 'https://www.youtube.com/watch?v=sgLW7Bx0IWQ', label: 'Watch on YouTube' },
    summary: 'A musical short I directed.',
    credits: [['Directed by', 'Kondwani Phiri']],
  },
];

window.SCREENPLAYS = [
  {
    id: 'shells',
    title: 'SHELLS',
    kind: 'Short film screenplay',
    context: 'USC Screenplay Pitch',
    when: 'Sep 2023',
    summary:
      "Shells is a short film screenplay I wrote during my sophomore year of college. It follows Amara, a sharp but emotionally guarded teenager navigating grief, pressure, and identity in the wake of her sister's death. Set between school offices, flashbacks, and a haunting memory from a gang-related night out, the story unfolds as a raw conversation about loss, family dynamics, and defining yourself when everyone else has already tried to. Shells blends dark humor, dialogue, and tense realism into a quiet portrait of survival.",
    pdf: 'screenplays/SHELLS%20FINAL%20DRAFT.pdf',
  },
];
