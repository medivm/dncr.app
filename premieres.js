/* 12 Days of Clipsmas: the one place to announce a premiere.
   Fill in title, videoId and description for the day, and set timeConfirmed to true.
   The homepage, the Clipsmas page and the archive all read this list. "Today",
   "Tomorrow" and "Premiered" labels follow the clock, and a video stays out of
   the archive until its premiere time. */
(function () {
  const PREMIERES = [
    {
      day: 1,
      dateIso: "2026-12-21T10:00:00+00:00", // 17:00 ICT
      title: "Biscuit | DNCR x Nha Bar",
      videoId: "4XxzZAg_nYY",
      timeConfirmed: true,
      description: "Daniela Horeanga is a PR professional by day and an all-things-music purveyor by night.",
      note: { key: "clipsmas.note.opening", text: "Opening premiere of 12 Days of Clipsmas" },
    },
    {
      day: 2,
      dateIso: "2026-12-22T10:00:00+00:00",
      title: "BAND-IT on the Hoi An Riverside | DNCR x Orka Station | Breakbeat, Minimal, House, Acid",
      videoId: "aEjmrtmv2ok",
      timeConfirmed: true,
      description:
        "BAND-IT is the production and DJ duo of Justfin and CSE Beats. Day 02 of 12 Days of Clipsmas on Da Nang Community Radio.",
    },
    {
      day: 3,
      dateIso: "2026-12-23T10:00:00+00:00",
      title: "Red | DNCR x Danang Summer Fest",
      videoId: "RU_yhC6UKhs",
      timeConfirmed: true,
      description:
        "Hanoi-based vinyl and digital DJ Red brings an eclectic, groove-driven selection to the coast. Day 03 of 12 Days of Clipsmas on Da Nang Community Radio.",
    },
    { day: 4, dateIso: "2026-12-24T10:00:00+00:00", title: null, videoId: null, timeConfirmed: false },
    { day: 5, dateIso: "2026-12-25T10:00:00+00:00", title: null, videoId: null, timeConfirmed: false },
    { day: 6, dateIso: "2026-12-26T10:00:00+00:00", title: null, videoId: null, timeConfirmed: false },
    {
      day: 7,
      dateIso: "2026-12-27T10:00:00+00:00",
      title: null,
      videoId: null,
      timeConfirmed: false,
      specialLink: { key: "clipsmas.note.sunday", text: "Also: Live Sunday (14:00 ICT) →", href: "/#schedule" },
    },
    { day: 8, dateIso: "2026-12-28T10:00:00+00:00", title: null, videoId: null, timeConfirmed: false },
    { day: 9, dateIso: "2026-12-29T10:00:00+00:00", title: null, videoId: null, timeConfirmed: false },
    { day: 10, dateIso: "2026-12-30T10:00:00+00:00", title: null, videoId: null, timeConfirmed: false },
    { day: 11, dateIso: "2026-12-31T10:00:00+00:00", title: null, videoId: null, timeConfirmed: false },
    {
      day: 12,
      dateIso: "2027-01-01T10:00:00+00:00",
      title: null,
      videoId: null,
      timeConfirmed: false,
      note: { key: "clipsmas.note.finale", text: "New Year's Day finale" },
    },
  ];

  const startMs = (item) => new Date(item.dateIso).getTime();
  const isUpcoming = (item, now = Date.now()) => startMs(item) > now;

  // Calendar day in Da Nang, as YYYY-MM-DD
  function ictDateKey(ts) {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Ho_Chi_Minh",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(ts));
  }

  const announced = () => PREMIERES.filter((d) => Boolean(d.videoId));
  const today = (now = Date.now()) =>
    announced().find((d) => ictDateKey(startMs(d)) === ictDateKey(now)) || null;
  const latestPremiered = (now = Date.now()) =>
    announced().filter((d) => !isUpcoming(d, now)).pop() || null;
  const byVideoId = (id) => announced().find((d) => d.videoId === id) || null;

  window.DNCR_PREMIERES = {
    all: PREMIERES,
    announced,
    today,
    latestPremiered,
    byVideoId,
    isUpcoming,
    ictDateKey,
    // Today's premiere, else the newest one already out, else the first announced
    spotlight: (now = Date.now()) => today(now) || latestPremiered(now) || announced()[0] || null,
  };
})();
