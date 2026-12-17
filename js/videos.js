/* ==========================================================================
   VIDEOS — edit this file to add / remove episodes.
   No other file needs to change.

   HOW TO ADD A VIDEO:
   1. Copy a block below (the part between the { and the matching }).
   2. Paste the full URL into "url" — YouTube or Vimeo both work:
        https://www.youtube.com/watch?v=XXXXXXXXXXX
        https://youtu.be/XXXXXXXXXXX
        https://vimeo.com/XXXXXXXXXX
        https://vimeo.com/XXXXXXXXXX/XXXXXXXXXX (private/unlisted link)
   3. Set "title" and (optionally) "description".
      Scheduled (not yet public) episode? Also add
        premiere: "2026-12-03T15:30:00-05:00",   (release time, Eastern)
        thumbnail: "images/your-thumbnail.jpg",
      The card shows the thumbnail with a "Premieres ..." badge until then,
      and switches to the player automatically at release time.
   4. Save the file, commit, and push — Vercel will redeploy automatically.

   Leave the array empty ( VIDEOS = []; ) and the site will show a friendly
   "episodes coming soon" placeholder instead of broken video boxes.
   ========================================================================== */

const VIDEOS = [
   {
      title: "Ep. 5: Kerry Waller of Courtside Coffee Catch-up — Hoops, Hugh Jackman & How Do You Say Kara?",
      url: "https://youtu.be/go-ddX5IBBQ",
      description: "Kara goes down under (again) for a crossover with Kerry Waller of Courtside Coffee Catch-up. Hoops, life, Oh F*ck Now What moments, Hugh Jackman, and the big question: how do you pronounce Kara?",
      premiere: "2026-12-17T15:00:00-05:00",
      thumbnail: "images/ep5-courtside-coffee-catch-up.jpg",
   },
   {
      title: "Ep. 4: Rachael Sporn — She Lost Olympic Gold to Kara at Home in Sydney. Is She Still Sore?",
      url: "https://youtu.be/ZeL_ROPugv8",
      description: "Australian Opals legend Rachael Sporn: three Olympic medals, 304 games for Australia, the WNBL's all-time leader in points and rebounds, and three seasons with the WNBA's Detroit Shock. Kara takes the podcast Down Under to talk Sydney 2000 and life after the final buzzer.",
      premiere: "2026-12-10T15:30:00-05:00",
      thumbnail: "images/ep4-rachael-sporn.jpg",
   },
   {
      title: "Ep. 3: Steve Emt — UConn Walk-On to Team USA Paralympian",
      url: "https://youtu.be/05duCIUsyaU",
      description: "UConn walk-on Steve Emt was paralyzed in a 1995 drunk-driving crash. He tells Kara how he went from rock bottom to three Paralympic Games with Team USA wheelchair curling.",
      // Until this time the card shows the thumbnail + a "Premieres" badge
      // instead of the (still private) YouTube player. Then it swaps itself.
      premiere: "2026-12-03T15:30:00-05:00",
      thumbnail: "images/ep3-steve-emt.jpg",
   },
   {
      title: "Ep. 2: The Mighty Ruthie — Ruthie Bolton",
      url: "https://youtu.be/XCwV9wQgkCo",
      description: "Two-time Olympic gold medalist, WNBA star, Army officer and Hall of Famer Ruthie Bolton sits down with her old Sydney 2000 teammate Kara to talk about life after the final buzzer.",
   },
   {
      title: "Ep. 1: Kelly Schumacher",
      url: "https://youtu.be/hwiQcZPPDNE",
      description: "The premiere episode: Kara sits down with Kelly Schumacher.",
   },
   {
          title: "Coming soon",
    url: "https://youtu.be/TAFv2dpKN88?si=mM7fDKKlY62c0fZK",          
      description: "",
   },
   {
      title: "Episode 1 teaser",
      url: "https://youtu.be/8dj7DKHd-C4?si=TERhh833hyOHHBlJ",
      description: "",
   },
   {
      title: "Episode 2 teaser",
      url: "https://youtu.be/ey2lmssG6Lk?si=eg0VqSx_E5BVmN3y",
      description: "",
   },
     // Example — delete or edit once you have a real episode:
     // {
     //   title: "Episode 1: Oh F*ck, Now What?",
     //   url: "https://youtu.be/qQOwH4bnCno?si=70S_fVfp2rAuf73",
     //   description: "KARA SAVES MEXICO."
     // },
   ];
