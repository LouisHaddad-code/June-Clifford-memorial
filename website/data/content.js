/**
 * Structured 40-Page Editorial Content — June Clifford Memorial (Final Edition)
 * Synchronised 1:1 with the finalised 40-page InDesign A5 PDF.
 * Drives both the Interactive Flipbook View and the Accessible Reading Mode.
 */
window.MEMORIAL_BOOK = {
  title: "June Clifford",
  subtitle: "Née Riggs (1940–2005)",
  dedication: "I feel so much pride in our family, and I hope this brings happiness to my grandad Gerald, to whom this book is dedicated.",
  dedicationAuthor: "Louis Haddad",
  dedicationDate: "December 2026",
  chapters: [
    { id: "frontispiece", title: "Portrait of June (Frontispiece)", tocTitle: "Portrait of June (Reserved Plate)", page: 2, displayPage: "02" },
    { id: "dedication", title: "Title & Dedication", tocTitle: "Title & Dedication", page: 3, displayPage: "03" },
    { id: "introduction", title: "Introduction", tocTitle: "Introduction", page: 4, displayPage: "04" },
    { id: "early-years", title: "Early Years in Willenhall (1940–1952)", tocTitle: "Early Years in Willenhall (1940–1952)", page: 6, displayPage: "06" },
    { id: "first-steps", title: "First Steps In A Great Order (Nov 1952)", tocTitle: "First Steps In A Great Order (Nov 1952)", page: 8, displayPage: "08" },
    { id: "marriage", title: "Marriage at Tettenhall Regis (Mar 1962)", tocTitle: "Marriage at Tettenhall Regis (Mar 1962)", page: 10, displayPage: "10" },
    { id: "wolverhampton", title: "Family Life in Wolverhampton", tocTitle: "Family Life in Wolverhampton", page: 13, displayPage: "13" },
    { id: "wightwick", title: "Wightwick Social Portrait (Apr 1966)", tocTitle: "Wightwick Social Portrait (Apr 1966)", page: 14, displayPage: "14" },
    { id: "sporting-life", title: "Sporting Life: Veterans Tennis (Oct 1996)", tocTitle: "Sporting Life: Veterans Tennis (Oct 1996)", page: 16, displayPage: "16" },
    { id: "scottish-dancing", title: "Scottish Country Dancing (Mar 1999)", tocTitle: "Scottish Country Dancing (Mar 1999)", page: 18, displayPage: "18" },
    { id: "clun-valley", title: "Settling in the Clun Valley", tocTitle: "Settling in the Clun Valley", page: 20, displayPage: "20" },
    { id: "ramblers", title: "South Shropshire Ramblers (2000–2001)", tocTitle: "South Shropshire Ramblers (2000–2001)", page: 21, displayPage: "21" },
    { id: "bedstone-wi", title: "Bedstone Women’s Institute (Mar 2001)", tocTitle: "Bedstone Women’s Institute (Mar 2001)", page: 25, displayPage: "25" },
    { id: "marches", title: "Hills & Walks of the Marches (2002–2003)", tocTitle: "Hills & Walks of the Marches (2002–2003)", page: 27, displayPage: "27" },
    { id: "winter-wi", title: "Winter at Bedstone WI (Feb–Mar 2004)", tocTitle: "Winter at Bedstone WI (Feb–Mar 2004)", page: 30, displayPage: "30" },
    { id: "spring-wi", title: "Spring in Bedstone Parish (Apr 2004)", tocTitle: "Spring in Bedstone Parish (Apr 2004)", page: 32, displayPage: "32" },
    { id: "the-clive", title: "Christmas at The Clive (Dec 2004)", tocTitle: "Christmas at The Clive (Dec 2004)", page: 34, displayPage: "34" },
    { id: "in-memoriam", title: "In Memoriam (1940–2005)", tocTitle: "In Memoriam (1940–2005)", page: 36, displayPage: "36" },
    { id: "index", title: "Chronological Archival Index", tocTitle: "Chronological Archival Index", page: 38, displayPage: "38" },
    { id: "sources", title: "Sources & Editorial Notes", tocTitle: "Sources & Editorial Notes", page: 39, displayPage: "39" }
  ],
  pages: [
    // Page 1 — Cover
    {
      num: 1,
      type: "cover",
      chapter: "cover",
      kicker: "AN ARCHIVAL MEMORIAL",
      title: "June Clifford",
      subtitle: "Née Riggs (1940–2005)",
      footer: "PRESS RECORDS & PHOTOGRAPHS"
    },

    // Page 2 — Frontispiece Portrait of June (Wimbledon)
    {
      num: 2,
      type: "frontispiece",
      chapter: "frontispiece",
      images: ["portrait-june"],
      footLabel: "1940 – 2005"
    },

    // Page 3 — Title & Dedication
    {
      num: 3,
      type: "title",
      chapter: "dedication",
      kicker: "AN ARCHIVAL MEMORIAL",
      title: "June Clifford",
      subtitle: "Née Riggs (1940–2005)",
      summary: "Wife of Gerald Reuben Clifford and mother of Katie, Jane, and Simon; grandmother to Holly, Toby, Lily, Ruby, Jacob, and Louis.",
      lead: "From her childhood enrolment in the Willenhall St. John Ambulance Cadets to her marriage at Tettenhall Regis, her decades in Wolverhampton and South Shropshire, and the warmth with which she was held by the communities of Bedstone and Ludlow, these pages gather the surviving press records and photographs of June’s life.",
      dedication: "I feel so much pride in our family, and I hope this brings happiness to my grandad Gerald, to whom this book is dedicated.",
      signoffName: "Louis Haddad",
      signoffDate: "December 2026"
    },

    // Page 4 — Introduction
    {
      num: 4,
      type: "blocks",
      chapter: "introduction",
      heading: "Introduction",
      date: "1940 – 2005",
      blocks: [
        { kind: "sub", text: "About this archival edition" },
        { kind: "p", text: "This memorial booklet brings together the surviving regional and national newspaper records, civil registration references, and historical press photographs documenting the life of June Clifford (née Riggs)." },
        { kind: "p", text: "To be compliant as best as possible with sound archival practice, historical photographs and newsprint clippings are reproduced faithfully without speculative restoration or invented detail. Due to the nature of sourcing images from online newspaper archives, files required processing via cropping, and where needed, given light processing in Photoshop to remove distortion, upscale the size and improve quality. Using generative AI or other forms of intensive editing was avoided to preserve the integrity of these historical and family history documents." },
        { kind: "p", text: "Where minor discrepancies or mislabelled cuttings were identified during editorial inspection, they are noted transparently alongside the relevant record rather than silently altered. AI was used to assist with layout, text formatting and reviewing the document, in addition to making website files for online viewing." },
        { kind: "p", text: "The creator takes responsibility for any errors or mistakes where they appear, and has made every effort as is possible to avoid these for the final version." }
      ]
    },

    // Page 5 — Contents
    {
      num: 5,
      type: "toc",
      chapter: "introduction",
      heading: "Contents",
      date: "40 PAGES"
    },

    // Page 6 — Clip 1a
    {
      num: 6,
      type: "plate",
      chapter: "early-years",
      images: ["clip-1a"]
    },

    // Page 7 — Early Years in Willenhall
    {
      num: 7,
      type: "blocks",
      chapter: "early-years",
      heading: "Early Years in\nWillenhall",
      date: "1940 – 1952",
      blocks: [
        { kind: "entry", title: "Willenhall Nursing Cadet Division", source: "— STAFFORDSHIRE NEWSLETTER · 15 NOV 1952 · P. 1" },
        { kind: "p", text: "Born in the summer of 1940 in the Bilston registration district (mother’s maiden name Edwards; GRO Vol. 6b, p. 1140), June Riggs grew up at 32, Gomer Street, Willenhall, Staffordshire." },
        { kind: "quote", text: "“A solemn promise ‘like the Knights of St. John, to be loyal to my sovereign, true to my honour, and faithful to the Order’ was made by over 100 cadets of the St. John Ambulance Brigade at Stafford’s first enrolment ceremony at the Oddfellows’ Hall on Sunday.”" },
        { kind: "quote", text: "“Willenhall Nursing Cadet Division.—Norma Baddams, Elaine Baugh, June Evans, Roma Everitt, Margaret Harris, Mary Hearn, Sheila Jones, June Riggs, Valerie Webster.”" },
        { kind: "p", html: "Her earliest surviving newspaper record appears in the <em>Staffordshire Newsletter</em> on Saturday, 15 November 1952, when twelve-year-old June travelled to the Oddfellows’ Hall, Stafford, for her formal enrolment in the Willenhall Nursing Cadet Division." }
      ]
    },

    // Page 8 — Clip 1b
    {
      num: 8,
      type: "plate",
      chapter: "first-steps",
      tall: true,
      images: ["clip-1b"]
    },

    // Page 9 — First Steps In A Great Order (Clip 1c + Ceremony)
    {
      num: 9,
      type: "blocks",
      chapter: "first-steps",
      heading: "First Steps In\nA Great Order",
      date: "NOV 1952",
      images: ["clip-1c"],
      blocks: [
        { kind: "plate", image: "clip-1c", maxH: "44%", tight: true },
        { kind: "entry", title: "The Enrolment Ceremony", source: "— STAFFORDSHIRE NEWSLETTER · 15 NOV 1952 · P. 1" },
        { kind: "p", compact: true, text: "Certificates were presented to the cadets by Dr. Allan Walker (County Ambulance Cadet Officer) and Mrs. J. M. Porter (County Nursing Cadet Officer). The ceremony was presided over by Area Commissioner Mr. F. G. Porter, conducted by County Commissioner Captain F. L. Richard, and addressed by the Archdeacon of Stafford (the Ven. W. A. Parker) and Deputy Mayor Alderman L. Dobson." }
      ]
    },

    // Page 10 — Clip 2
    {
      num: 10,
      type: "plate",
      chapter: "marriage",
      tall: true,
      images: ["clip-2"]
    },

    // Page 11 — Marriage at Tettenhall Regis
    {
      num: 11,
      type: "blocks",
      chapter: "marriage",
      heading: "Marriage at\nTettenhall Regis",
      date: "MARCH 1962",
      blocks: [
        { kind: "entry", title: "St. Michael and All Angels", source: "— EXPRESS AND STAR · 15 MAR 1962" },
        { kind: "p", text: "On 15 March 1962, June Riggs married Gerald Reuben Clifford at the historic parish church of St. Michael and All Angels, Tettenhall, Wolverhampton (GRO Marriage Index: Q1 1962, Bilston Vol. 9b, p. 69)." },
        { kind: "quote", text: "“Given away by her step-father, Mr. Asprey, the bride wore a full-length dress of ivory brocade, a tulle veil and a pearl and crystal coronet.”" },
        { kind: "quote", text: "“The bridesmaids were Misses Jennifer Clifford (bridegroom’s sister) and Carol and Denise Asprey (bride’s step-sisters). The best man was Mr. Ian Taylor.”" },
        { kind: "p", compact: true, text: "The report records that June was the eldest daughter of Mr. and Mrs. George Asprey, of 32, Gomer Street, Willenhall, while Gerald — educated at Adams Grammar School, Newport, and vice-captain of Lilleshall Cricket Club — was the eldest son of Mr. Reuben Clifford, Tettenhall magistrate and Willenhall Rotarian, and Mrs. Clifford, of 53, Yew Tree Lane, Wergs." }
      ]
    },

    // Page 12 — Intentionally Blank
    {
      num: 12,
      type: "blank",
      chapter: "marriage",
      text: "This page has been left intentionally blank"
    },

    // Page 13 — Family Life in Wolverhampton
    {
      num: 13,
      type: "blocks",
      chapter: "wolverhampton",
      heading: "Family Life in\nWolverhampton",
      date: "1962 – 1996",
      blocks: [
        { kind: "sub", text: "Penn, Wightwick & the family home" },
        { kind: "p", text: "Following their marriage at Tettenhall Regis, Gerald and June made their home in Wolverhampton, raising their children Katie, Jane, and Simon." },
        { kind: "p", text: "The surviving press records from these decades capture June both in the social life of Wightwick Cricket Club and on the lawn tennis courts of Wolverhampton Lawn Tennis & Squash Club, before the couple later moved west to South Shropshire." }
      ]
    },

    // Page 14 — Clip 3
    {
      num: 14,
      type: "plate",
      chapter: "wightwick",
      images: ["clip-3"]
    },

    // Page 15 — Wightwick Social Portrait
    {
      num: 15,
      type: "blocks",
      chapter: "wightwick",
      heading: "Wightwick Social\nPortrait",
      date: "APRIL 1966",
      blocks: [
        { kind: "sub", text: "Express and Star, Monday, 25 April 1966, Page 18" },
        { kind: "entry", title: "Wightwick Social Record", source: "— EXPRESS AND STAR · 25 APR 1966 · P. 18" },
        { kind: "p", html: "Published on page 18 of the Wolverhampton <em>Express and Star</em> on Monday, 25 April 1966 within the Social Section and alongside Wightwick Cricket Club notices, recording June during the family’s years in the Wolverhampton area." },
        { kind: "quote", text: "“Four delightful young women at the pre-season dance of Wightwick Cricket Club at the Hollybush, Penn-road, are (left to right): Barbara Ainsworth, of Tettenhall, Joan Howells, of Fordhouses, Pat Pioli, of Sedgley, and June Clifford, of Penn.”" }
      ]
    },

    // Page 16 — Clip 4
    {
      num: 16,
      type: "plate",
      chapter: "sporting-life",
      tall: true,
      images: ["clip-4"]
    },

    // Page 17 — Sporting Life in Wolverhampton
    {
      num: 17,
      type: "blocks",
      chapter: "sporting-life",
      heading: "Sporting Life in\nWolverhampton",
      date: "OCTOBER 1996",
      blocks: [
        { kind: "entry", title: "Veterans Lawn Tennis Championships", source: "— EXPRESS AND STAR · 10 OCT 1996 · P. 63" },
        { kind: "p", text: "An enthusiastic and competitive lawn tennis player throughout her decades in Wolverhampton, June competed regularly in club and veterans doubles tournaments prior to her and Gerald’s move to South Shropshire." },
        { kind: "p", text: "In October 1996, partnering Jill Madelin, she reached the final of the Women’s Doubles plate competition at Wolverhampton Lawn Tennis & Squash Club." },
        { kind: "quote", text: "“Women’s doubles: Trish Davies and Marjorie Edwards beat June Clifford and Jill Madelin 1-6, 7-6, 6-1.”" },
        { kind: "note", head: "ARCHIVAL VERIFICATION NOTE", text: "The earlier draft booklet stated that June and Jill lost 7–5, 6–2 to “Sheila Shaffery and Chris Reid” after leading 4–1. The actual clipping reproduced opposite names Mike Shaffery and Paddy Reid as the main winners, Joyce Cullen and Leslie Quick as the women’s doubles winners, and records June Clifford and Jill Madelin as runners-up in the Women’s Doubles plate final (1–6, 7–6, 6–1)." }
      ]
    },

    // Page 18 — Clip 5a
    {
      num: 18,
      type: "plate",
      chapter: "scottish-dancing",
      images: ["clip-5a"]
    },

    // Page 19 — Scottish Country Dancing (Clips 5b & 5c + updated note)
    {
      num: 19,
      type: "blocks",
      chapter: "scottish-dancing",
      heading: "Scottish Country\nDancing",
      date: "MAR – APR 1999",
      images: ["clip-5b", "clip-5c"],
      blocks: [
        { kind: "plate", image: "clip-5b", maxH: "31%", tight: true },
        { kind: "plate", image: "clip-5c", maxH: "27%", width: "48%", centered: true, tight: true },
        { kind: "note", tight: true, head: "EDITORIAL NOTE ON CLIP 5C", text: "The notice reads “JUNE CLIFFORD IS 50 TODAY!” Since June’s birthdate was close enough to be realistically applicable, this notice is retained from the source archive pending confirmation whether it refers to a relative or contains a newspaper error. Other June Cliffords did lead to articles which were disregarded during research." }
      ]
    },

    // Page 20 — Settling in the Clun Valley
    {
      num: 20,
      type: "blocks",
      chapter: "clun-valley",
      heading: "Settling in the\nClun Valley",
      date: "1999",
      blocks: [
        { kind: "sub", text: "Bedstone & Hopton Castle Village Hall" },
        { kind: "entry", title: "“On Their Toes” at Bedstone", source: "— THE JOURNAL · 26 MAR 1999 · P. 6" },
        { kind: "quote", text: "“A little piece of Scotland visited Bedstone and Hopton Castle Village Hall this week. Mrs Shirley Ambrose has started Scottish dancing lessons and already the lessons are attracting dancers from a wide area.”" },
        { kind: "p", text: "After moving to the quiet parish of Bedstone near Bucknell in South Shropshire, June and Gerald warmly embraced village life, joining the weekly Scottish country dancing sessions at Bedstone and Hopton Castle Village Hall." },
        { kind: "entry", spaced: true, title: "Birthday Greeting in the Mercury", source: "— BIRMINGHAM WEEKLY MERCURY · 25 APR 1999" },
        { kind: "quote", text: "“JUNE CLIFFORD IS 50 TODAY! Happy Birthday Love from all family & friends.”" }
      ]
    },

    // Page 21 — South Shropshire Ramblers
    {
      num: 21,
      type: "blocks",
      chapter: "ramblers",
      heading: "South Shropshire\nRamblers",
      date: "2000 – 2001",
      blocks: [
        { kind: "entry", title: "Craven Arms AGM & Committee", source: "— SOUTH SHROPSHIRE JOURNAL · 8 DEC 2000 · P. 34" },
        { kind: "p", text: "At the South Shropshire Group of the Ramblers Association AGM at Craven Arms reported on 8 December 2000, retiring chairman Dennis Nisbet highlighted the need for footpath assistants across parishes including Bishop’s Castle, Cleobury Mortimer, Worthen, and Chirbury, while Gerald Clifford was elected chairman and June Clifford and Peter James joined the committee:" },
        { kind: "quote", text: "“The Ramblers then elected new officers, Gerald Clifford as chairman, Eric Phillips and Phil Smith as joint secretaries, and two new members, June Clifford and Peter James, were added to the committee.”" },
        { kind: "entry", spaced: true, title: "Clun Valley & Black Hill Walk", source: "— THE JOURNAL · 7 DEC 2001 · P. 5" },
        { kind: "quote", text: "“Gerald and June Clifford will take walkers on a ten-mile trip around the beautiful Clun Valley and Black Hill on Sunday, December 16 starting at 10am from Hopton Titterhill Forest car park.”" }
      ]
    },

    // Page 22 — Clip 6
    {
      num: 22,
      type: "plate",
      chapter: "ramblers",
      images: ["clip-6"]
    },

    // Page 23 — Clip 7
    {
      num: 23,
      type: "plate",
      chapter: "ramblers",
      tall: true,
      images: ["clip-7"]
    },

    // Page 24 — Clip 9b
    {
      num: 24,
      type: "plate",
      chapter: "ramblers",
      images: ["clip-9b"]
    },

    // Page 25 — Bedstone Women’s Institute
    {
      num: 25,
      type: "blocks",
      chapter: "bedstone-wi",
      heading: "Bedstone Women’s\nInstitute",
      date: "MARCH 2001",
      blocks: [
        { kind: "entry", title: "First Place at Bedstone WI", source: "— SHROPSHIRE STAR · 15 MAR 2001 · P. 28" },
        { kind: "p", text: "Alongside her service with the South Shropshire Ramblers, June was a stalwart of the Bedstone Women’s Institute, regularly acting as hostess, preparing suppers, and entering the monthly competition." },
        { kind: "p", html: "In the <em>Shropshire Star</em>’s Focus on the WIs page of Thursday, 15 March 2001, the Bedstone branch report records an illustrated talk by Dr. Colin Fletcher on his medical work in the Solomon Islands, concluding with the monthly competition result:" },
        { kind: "quote", text: "“Supper was provided by Mrs Anne Wadsworth and Mrs Ronnie Oates. Mrs Beti Lloyd won the draw and the competition was tied for first place between Mrs Hope Ramsay and Mrs June Clifford.”" },
        { kind: "sub", small: true, text: "In the original broadsheet, the Bedstone dispatch began at the foot of column six and wrapped to the top of column seven; the two segments are joined opposite into a single reading column." }
      ]
    },

    // Page 26 — Clip 8
    {
      num: 26,
      type: "plate",
      chapter: "bedstone-wi",
      tall: true,
      images: ["clip-8"]
    },

    // Page 27 — Hills & Walks of the Marches
    {
      num: 27,
      type: "blocks",
      chapter: "marches",
      heading: "Hills & Walks of\nthe Marches",
      date: "2002 – 2003",
      blocks: [
        { kind: "sub", text: "Radnor Hills, Clunbury & Hopesay, and the 2003 Ramblers AGM" },
        { kind: "entry", title: "Leading Walks Across the Border", source: "— SOUTH SHROPSHIRE JOURNAL · 15 FEB & 23 AUG 2002" },
        { kind: "p", text: "Throughout 2002 and 2003 Gerald and June remained active walk leaders and committee stalwarts for the South Shropshire Ramblers, leading a ten-mile Radnor Hill walk in Powys from Whitton in February 2002 and a nine-mile local trek around Clunbury and Hopesay in August 2002:" },
        { kind: "quote", text: "“On Sunday, Gerald and June Clifford will lead a 10 mile Radnor Hill walk in Powys, meeting at Whitton at 10.30am.”" },
        { kind: "quote", text: "“Cheryl Johnstone led an energetic 12 mile hill walk in the Kerry area of Mid Wales and Gerald and June Clifford led a nine mile local trek in the Clunbury and Hopesay area.”" },
        { kind: "entry", spaced: true, title: "Looking Ahead to 2004", source: "— SOUTH SHROPSHIRE JOURNAL · 2003 AGM" },
        { kind: "p", compact: true, text: "At the group’s annual general meeting on 3 December 2003, retiring chairman Gerald Clifford was thanked for his service to the club as members looked ahead to 2004." }
      ]
    },

    // Page 28 — Clip 9a
    {
      num: 28,
      type: "plate",
      chapter: "marches",
      images: ["clip-9a"]
    },

    // Page 29 — Clip 9c + Ramblers note
    {
      num: 29,
      type: "blocks",
      chapter: "marches",
      centerVertically: true,
      images: ["clip-9c"],
      blocks: [
        { kind: "plate", image: "clip-9c", maxH: "52%" },
        { kind: "note", spaced: true, head: "MISSING CLIPPING — 23 AUGUST 2002", text: "The abundance of clippings from archives which show the activities of the South Shropshire Ramblers, the South Shropshire branch of the Ramblers Association and the later Hafren Ramblers group could produce a book of their own, with the extensive years of community activity and service from June, Gerald and later Margaret Harty are exemplary." }
      ]
    },

    // Page 30 — Winter at Bedstone WI (Clip 10)
    {
      num: 30,
      type: "blocks",
      chapter: "winter-wi",
      heading: "Winter at\nBedstone WI",
      date: "FEB 2004",
      images: ["clip-10"],
      blocks: [
        { kind: "plate", image: "clip-10", maxH: "48%", tight: true },
        { kind: "p", text: "In February 2004 June served as hostess alongside Sheila Band at the monthly gathering of the Bedstone Women’s Institute, continuing her long contribution to parish hospitality." }
      ]
    },

    // Page 31 — Hospital Get-Well Wishes (Clip 11)
    {
      num: 31,
      type: "blocks",
      chapter: "winter-wi",
      heading: "Hospital\nGet-Well Wishes",
      date: "MAR 2004",
      images: ["clip-11"],
      blocks: [
        { kind: "plate", image: "clip-11", maxH: "62%", width: "55%", centered: true, tight: true },
        { kind: "p", compact: true, text: "Weeks later, when illness briefly kept her in hospital, her neighbours signed and sent a get-well card wishing her a swift return." }
      ]
    },

    // Page 32 — Clips 12a & 12b
    {
      num: 32,
      type: "blocks",
      chapter: "spring-wi",
      images: ["clip-12a", "clip-12b"],
      blocks: [
        { kind: "plate", image: "clip-12a", maxH: "18%", tight: true },
        { kind: "plate", image: "clip-12b", maxH: "62%", tight: true }
      ]
    },

    // Page 33 — Spring in Bedstone Parish
    {
      num: 33,
      type: "blocks",
      chapter: "spring-wi",
      heading: "Spring in\nBedstone Parish",
      date: "APRIL 2004",
      blocks: [
        { kind: "sub", text: "Recovery & Return to Bedstone WI, 9 April 2004" },
        { kind: "entry", title: "Welcome News of Recovery", source: "— THE JOURNAL · 9 APR 2004 · P. 18" },
        { kind: "p", html: "By the following month’s report, published under the banner headline “Delightful journey was music to their ears...” in <em>The Journal</em> on Friday, 9 April 2004, the Bedstone WI shared welcome news of June’s recovery:" },
        { kind: "quote", text: "“Mrs Sandra Schofield was welcomed as a visitor, and pleasure was expressed that Mrs June Clifford was getting better from her illness.”" },
        { kind: "p", text: "Recovered enough by that winter to rejoin her friends, June looked forward to gathering again with the Ramblers at the end of the year." }
      ]
    },

    // Page 34 — Clip 13
    {
      num: 34,
      type: "plate",
      chapter: "the-clive",
      images: ["clip-13"]
    },

    // Page 35 — Christmas at The Clive
    {
      num: 35,
      type: "blocks",
      chapter: "the-clive",
      heading: "Christmas at\nThe Clive",
      date: "DECEMBER 2004",
      blocks: [
        { kind: "sub", text: "Ludlow Ramblers Annual Dinner, Bromfield, 10 December 2004" },
        { kind: "entry", title: "An Evening Among Friends", source: "— THE JOURNAL · 17 DEC 2004 · P. 15" },
        { kind: "p", text: "On Friday, 10 December 2004, June and Gerald joined fellow walkers for the Ludlow Ramblers’ annual Christmas dinner at The Clive in Bromfield." },
        { kind: "p", html: "Photographed for <em>The Journal</em> the following week, the gathering captures the warmth and companionship of the South Shropshire walking community in which June and Gerald had spent so many happy years." }
      ]
    },

    // Page 36 — Clip 14
    {
      num: 36,
      type: "plate",
      chapter: "in-memoriam",
      images: ["clip-14"]
    },

    // Page 37 — In Memoriam
    {
      num: 37,
      type: "memoriam",
      chapter: "in-memoriam",
      heading: "In Memoriam",
      date: "1940 – 2005",
      subheading: "In Loving Memory (1940–2005)",
      paragraphs: [
        "June Clifford of Bedstone, Shropshire, formerly of Wightwick, Wolverhampton, died peacefully at her home on Monday, 28 November 2005, aged sixty-five, after a long illness bravely fought. Her funeral service took place at St. Cuthbert’s Church, Clungunford, on Monday, 5 December 2005 at noon, followed by interment at St. Mary’s Church, Bedstone."
      ],
      noticeLabel: "PUBLISHED OBITUARY NOTICE",
      noticeSource: "EXPRESS AND STAR · 1 DEC 2005  ·  THE DAILY TELEGRAPH · 2 DEC 2005",
      quote: "“CLIFFORD.—JUNE of Bedstone, Shropshire. Died peacefully at her home, aged 65 years, on November 28th after a long illness bravely fought. Dear wife of Gerald and mother of Jane, Simon and Katie. Loving daughter of Joan and sister to Carol, Denise and the late George. Funeral service at St Cuthbert’s Church, Clungunford, Shropshire on December 5th at 12 noon. Family flowers only, donations to Cancer Research UK.”"
    },

    // Page 38 — Chronological Archival Index (10 left, 9 right matching final PDF)
    {
      num: 38,
      type: "index",
      chapter: "index",
      heading: "Chronological\nArchival Index",
      date: "1940 – 2005",
      entries: [
        ["1940 (Q3)", "Civil Birth — Bilston Vol. 6b, p. 1140 (Mother: Edwards)."],
        ["15 NOV 1952", "<em>Staffordshire Newsletter</em> (p. 1) — St. John Cadets [Clips 1a–1c]."],
        ["15 MAR 1962", "<em>Express and Star</em> — Wedding at Tettenhall Regis [Clip 2]."],
        ["25 APR 1966", "<em>Express and Star</em> (p. 18) — Wightwick social portrait [Clip 3]."],
        ["10 OCT 1996", "<em>Express and Star</em> (p. 63) — Veterans tennis plate final [Clip 4]."],
        ["26 MAR 1999", "<em>The Journal</em> (p. 6) — Bedstone Scottish dancing [Clips 5a–5b]."],
        ["25 APR 1999", "<em>Birmingham Weekly Mercury</em> — Birthday notice [Clip 5c]."],
        ["8 DEC 2000", "<em>South Shropshire Journal</em> (p. 34) — Ramblers committee [Clip 6]."],
        ["15 MAR 2001", "<em>Shropshire Star</em> (p. 28) — Tied 1st at Bedstone WI [Clip 8]."],
        ["14 NOV 2001", "Craven Arms AGM report — June re-elected [Clip 7]."],
        ["7 DEC 2001", "<em>The Journal</em> (p. 5) — Clun Valley &amp; Black Hill walk [Clip 9b]."],
        ["15 FEB 2002", "<em>South Shropshire Journal</em> — Radnor Hills 10-mile walk [Clip 9a]."],
        ["23 AUG 2002", "<em>South Shropshire Journal</em> (p. 4) — Clunbury &amp; Hopesay (scan missing)."],
        ["LATE 2003", "<em>South Shropshire Journal</em> — Ramblers AGM (“Look to 2004”) [Clip 9c]."],
        ["13 FEB 2004", "<em>The Journal</em> (p. 18) — Bedstone WI supper hostess [Clip 10]."],
        ["5 MAR 2004", "<em>The Journal</em> (p. 16) — Bedstone WI hospital card [Clip 11]."],
        ["9 APR 2004", "<em>The Journal</em> (p. 18) — Bedstone WI recovery [Clips 12a–12b]."],
        ["17 DEC 2004", "<em>The Journal</em> (p. 15) — Dinner at The Clive, Bromfield [Clip 13]."],
        ["1–2 DEC 2005", "<em>Express and Star</em> &amp; <em>Daily Telegraph</em> (p. 28) — Obituaries [Clip 14]."]
      ]
    },

    // Page 39 — Sources & Editorial Notes
    {
      num: 39,
      type: "sources",
      chapter: "sources",
      heading: "Sources &\nEditorial Notes",
      date: "VERIFICATION",
      sections: [
        {
          label: "ARCHIVAL SOURCES",
          html: "Compiled from surviving regional and national press records: <em>Staffordshire Newsletter</em>, Wolverhampton <em>Express and Star</em>, <em>The Journal</em>, <em>South Shropshire Journal</em>, <em>Shropshire Star</em>, <em>Birmingham Weekly Mercury</em>, <em>The Daily Telegraph</em>, and GRO Civil Registration indices."
        },
        {
          label: "EDITORIAL VERIFICATION SUMMARY",
          paragraphs: [
            "Every clipping embedded in the original draft was extracted and inspected at native resolution. The commentary and titles were taken as understood from the content of these articles and may not represent the reality of life at these times, especially during June’s brave fight against cancer in later life. The locations of family life may also be incorrect, and are taken as read from the articles.",
            "If mistakes have been made, I will fix them."
          ]
        },
        {
          label: "FAMILY PHOTOGRAPHS",
          html: "Page 2 has a photo from a private scanned image of June taken at Wimbledon."
        }
      ]
    },

    // Page 40 — Back Cover / Closing Leaf
    {
      num: 40,
      type: "back-cover",
      chapter: "sources",
      closing: "June Clifford · 1940–2005"
    }
  ]
};
