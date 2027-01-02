/*
 * Vaultara Capital — Local news data file.
 *
 * This is the single source for the "Local news" stories. Since the
 * 2026-11-13 multi-page rebuild, each story lives on its OWN article page
 * (the "slug" field); news.html and news-archive.html carry list cards
 * (headline, picture, date, standfirst) that link to the article pages,
 * whose static HTML mirrors the full briefing below. news-archive.js also
 * renders the list on the archive page. A refresh updates this file AND
 * the mirrors (list cards + article page) in the same change.
 *
 * SHARPENED STANDARD (2026-11-11): news is ALL the information, read fully
 * on the page. Every item is a FULL briefing — headline, date, a real
 * picture, and a multi-paragraph body (the "body" array) written in our own
 * words — never a stub and never a teaser. Sources are referred to BY NAME
 * ONLY as a plain-text credit; no item carries a link of any kind.
 * Pictures are free-license library photos served from the Unsplash CDN —
 * the image src is the ONLY URL an item may carry, and it is never a
 * source-article image.
 *
 * Each item also carries a "lane" — "Florida & Local" or
 * "National & World" — which the news index groups by and each
 * story page shows above its date line.
 *
 * Refresh mechanics (owner rule, 2026-11-11): a morning-cadence editor/agent
 * pass replaces the dated items here — newest first, every item dated.
 * There is NO live scraping and NO feed fetch. An item with an
 * "expiresAfter" date must be replaced by the first refresh after that
 * date; its facts remain true as a dated record until then.
 */
window.VAULTARA_LOCAL_NEWS = [

  {
    dateISO: "2027-01-02",
    slug: "news-florida-isaias-physical-deadline-extended-jan-9.html",
    lane: "Florida & Local",
    standfirst: "Notices published in the Federal Register on December 31, 2026 extend the Hurricane Isaias physical-damage deadline from December 28 to Saturday, January 9, 2027 for eight Panhandle counties — the economic-injury deadline stays July 27, 2027, and business rates in the original declaration were 4% without credit available elsewhere.",
    dateLabel: "January 2, 2027",
    headline: "Panhandle owners get extra time: the SBA extends Hurricane Isaias physical-damage loan applications to January 9",
    body: [
      "A deadline this page reported as passed has been moved. Floridians seeking federal loans for physical damage from Hurricane Isaias now have until Saturday, January 9, 2027 to apply to the U.S. Small Business Administration, according to notices published Thursday, December 31, 2026 in the Federal Register. The original deadline was December 28, 2026, and the SBA issued the extension on December 25. One notice amends the agency's main declaration for the hurricane, and a second makes the same change for a related declaration covering private nonprofit organizations. The disaster covers damage from Hurricane Isaias between October 6 and October 12, 2026.",
      "Eight Florida counties were named as primary disaster areas eligible for both physical damage and economic injury loans: Bay, Escambia, Gulf, Holmes, Okaloosa, Santa Rosa, Walton and Washington. Neighboring areas qualify only for economic injury loans: Calhoun, Franklin, Jackson and Liberty counties in Florida and Baldwin, Covington, Escambia and Geneva counties in Alabama. Thursday's notices changed only the physical damage deadline — applications for economic injury loans remain due July 27, 2027, and all other information in the original declarations stays unchanged. In the original declaration, business physical-damage rates were 4% for those without credit available elsewhere and 8% for those with it, and private nonprofit organizations could borrow for physical damage at 3.625%.",
      "The earlier SBA figures show work already done and work still possible: as of December 14, the SBA had approved more than $26 million in disaster loans for Florida businesses, nonprofits, homeowners and renters affected by the hurricane — more than $23.6 million for home and personal property loans and more than $2.4 million for business physical damage and economic injury loans. The agency has said loan terms can run up to 30 years and that interest does not begin to accrue and payments are not due until 12 months after the first disbursement. An extension is extra time to file, not a decision on any file: the SBA still sets eligibility, amount and terms on each applicant's financial condition. Vaultara Capital charges no advance fees, and a review is not a promise of approval.",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      alt: "The storefront of a small retail business on a main street",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "Launchpad Digital, reporting Federal Register notices published December 31, 2026 and the original SBA declaration for Hurricane Isaias",
    sourceDateLabel: "December 31, 2026",
  },
  {
    dateISO: "2027-01-02",
    slug: "news-florida-training-grants-iwt-qrt-open-2027.html",
    lane: "Florida & Local",
    standfirst: "CareerSource Florida's Incumbent Worker Training reimburses up to 50% of pre-approved training costs — up to 75% for businesses with 25 or fewer employees — capped at $100,000 from a $3 million statewide pot, while Quick Response Training holds $7.5 million for companies creating new full-time jobs; Florida runs no general-purpose cash grant for small businesses.",
    dateLabel: "January 2, 2027",
    headline: "Florida's state business grants are training grants: $3 million for current workers and $7.5 million for new hires stay open into June 2027",
    body: [
      "An owner searching for a Florida state grant should know the shape of what the state actually runs. Florida's state government does not run a general-purpose cash grant for small businesses; what it runs are training grants through CareerSource Florida, which pays back part of what a business spends training employees — and retail businesses are not eligible for the main one. Both programs below are open for the period from July 2026 to June 2027, on the program pages and guidelines read on January 1, 2027.",
      "Incumbent Worker Training is the one most small businesses can use. A business chooses a training provider, CareerSource Florida approves the training costs before the training starts, and the program reimburses part of them: up to 50% for most companies, and up to 75% for a business with 25 or fewer employees or one in a rural county, a distressed area, a brownfield or a HUBZone, capped at $100,000 per grant, from $3 million statewide, with awards made monthly and one award per company every other year. It is for for-profit companies operating at least one year, training W-2 employees who work at least 37.5 hours a week and have been with the company six months; retail establishments are not eligible. The timing rule decides many files: apply at least 45 business days before the training starts, and train only after the contract is fully executed — training that starts before the contract is in place is not reimbursed, and trainee wages and travel are not paid.",
      "Quick Response Training is the hiring version. It pays part of the cost of customized training — trainers, curriculum and materials, not trainee wages — for companies creating new, permanent, full-time jobs of 37.5 hours a week or more in qualified targeted industries, with non-degree training of 24 months or less. The statewide pot is $7.5 million, first-time applicants are put first, and CareerSource posts a notice when funds run out. A business that is not adding full-time jobs does not qualify for this one. Neither program is a cash grant for general costs, and neither is an approval promised in advance: each application is read on its own rules and timing. Vaultara Capital charges no advance fees, and a review is not a promise of approval.",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      alt: "Business people reviewing paperwork and plans together at a table with laptops",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "SupplierDiversity.com, Florida small business grants in 2027, reporting CareerSource Florida program pages and guidelines read January 1, 2027",
    sourceDateLabel: "January 1, 2027",
  },
  {
    dateISO: "2027-01-02",
    slug: "news-january-prime-benchmark-jan-4-peg-rate.html",
    lane: "National & World",
    standfirst: "Because January 1 was a federal holiday and January 2 is a Saturday, the first business day that sets January's prime-based SBA ceilings is Monday, January 4: if prime holds at 7.25% that day, the variable ceilings apply as reported here yesterday, and the SBA's separate Optional Peg Rate for January through March is 5.25%.",
    dateLabel: "January 2, 2027",
    headline: "January's SBA prime benchmark is not set until Monday, January 4 — and the January–March peg rate is 5.25%",
    body: [
      "Yesterday this page published January's SBA rate ceilings with a condition attached, and today the calendar part of that condition can be stated precisely. When prime is the base rate, the SBA uses the prime rate on the first business day of the month, and the initial maximum is set on the application receipt date. January 1, 2027 was a federal holiday and January 2 is a Saturday, so that first business day is Monday, January 4. If the bank prime rate holds at 7.25% on January 4, the maximum variable rate on a prime-based SBA 7(a) loan over $350,000 will be 10.25% — compared with 9.75% in August — with the smaller-loan ceilings at 13.75% on $50,000 or less, 13.25% over $50,000 to $250,000 and 11.75% over $250,000 to $350,000, up to the standard 7(a) maximum of $5 million. Until January 4, those January figures remain conditional on prime holding, exactly as the source states them.",
      "Two related benchmarks in the same report are not the prime-based ceilings, and an owner should not mix them up. The SBA's notice for January through March sets the Optional Peg Rate, an alternative benchmark for variable-rate SBA loans, at 5.25%. The same notice caps the third-party lender's portion of a 504 project at six points over New York prime — 13.25% assuming a 7.25% prime — unless applicable state law imposes a lower maximum; that is not the fixed rate on the Certified Development Company's portion of a 504 loan. The report also puts a payment on the change: on a hypothetical $500,000, 10-year loan, the move from August's 9.75% cap to a conditional January 10.25% cap is about $138 more per month and roughly $16,600 more in total interest, assuming monthly amortization, a constant rate throughout the term and no fees.",
      "What owners actually reported paying moved faster than prime over the fall. In NFIB's November Small Business Economic Trends survey, owners reported paying an average of 8.9% on short-maturity loans, up 0.4 points from October and 1.4 points from August's 7.5%, while prime rose only a quarter point over that August-to-November period — and the report cautions that changing borrower and loan mixes can influence the average, so the rise does not by itself prove a direct pass-through from Federal Reserve policy. A ceiling is not a quote, and a benchmark date is not an approval date: lenders can price below the ceiling and still review each file on its own credit, cash flow and collateral. Vaultara Capital charges no advance fees, and a review is not a promise of approval.",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      alt: "A modern office building seen from street level",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "Funder Intel, business loan rates for 2027, reporting Federal Reserve decisions and H.15 data, the SBA January–March notice and NFIB's November survey",
    sourceDateLabel: "December 31, 2026",
  },

  {
    dateISO: "2027-01-01",
    slug: "news-florida-disaster-amendment-public-assistance-only.html",
    lane: "Florida & Local",
    standfirst: "A Florida disaster amendment published in the Federal Register on December 31, 2026 is designated Public Assistance Only — it reimburses government agencies and certain nonprofits and opens no new SBA disaster loans for small businesses, so it creates nothing on a business's credit file.",
    dateLabel: "January 1, 2027",
    headline: "Florida's December 31 disaster amendment is Public Assistance Only — it opens no new SBA loans for businesses",
    body: [
      "A Florida business owner reading disaster headlines this week could easily take one of them the wrong way. On December 31, 2026, the Federal Register published an amendment to a major disaster declaration for the State of Florida, expanding the scope of federal Public Assistance funding tied to the existing disaster. The designation is the story: Public Assistance Only directs federal reimbursement toward public infrastructure and government agency costs — counties, municipalities and certain nonprofits, for debris removal, emergency protective measures and repair of public facilities. It does not create an SBA Economic Injury Disaster Loan program for Florida small businesses under this amendment, and it does not open a new application window for owners.",
      "The credit-file point follows from the same designation, and it is the reason this page reports a non-event carefully. Public Assistance dollars flow to government entities, not to a private business's EIN, so this amendment creates no new loan, no new tradeline and no new SBA loan number — nothing for Dun & Bradstreet, Experian Business or Equifax Business Credit to report for a private business. That is different from an EIDL-eligible declaration, where an approved loan does eventually appear as a new account once SBA reporting and servicing reach the bureaus. Florida has had disaster amendments in past cycles that did expand SBA eligibility directly; this one is narrower, and the designation line is what tells an owner which kind it is.",
      "The practical step is a reading habit, not an application. Before changing any funding plan on a disaster headline, check whether the notice says Public Assistance or Individual Assistance and EIDL — only the second opens business loans. The doors that are genuinely open to Florida owners today are the ones already on this page, each on its own rules and deadlines. A declaration that opens nothing is still worth reporting plainly, because an owner who waits for a window that never opened loses time that a real door could have used. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      alt: "The storefront of a small retail business on a main street",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "BCC Supplies, reporting the Federal Register amendment to Florida's major disaster declaration published December 31, 2026",
    sourceDateLabel: "Updated January 1, 2027",
  },
  {
    dateISO: "2027-01-01",
    slug: "news-tampa-directlend-500-million-requested.html",
    lane: "Florida & Local",
    standfirst: "Tampa-based DirectLend AI says its lender-matching platform has now processed $500 million in requested small-business loan amounts — a demand signal from owners, not $500 million lent, and a reminder that a match is a starting point, not an approval.",
    dateLabel: "January 1, 2027",
    headline: "A Tampa matching platform passes $500 million in requested business loans — requested, not funded",
    body: [
      "A Florida number worth reading precisely closed the year. DirectLend AI, an online matching platform based in Tampa and supported by Embarc Collective, a Tampa startup platform, announced on December 30, 2026 that it has reached $500 million in total requested small-business loans processed through its platform. The word that decides what the number means is “requested”: $500 million is the cumulative value of the loan amounts users asked for and were matched on, not money lent, approved or funded. The company says the milestone reflects growing demand among small and medium-sized business owners for data-driven paths to financing.",
      "How the platform works is the useful part for an owner. It analyzes dozens of data points from each business profile to match owners with lenders suited to their financial situations, across funding options that may include SBA loans, lines of credit and other business financing, acting as an intermediary layer between owners and a network of lending partners. The businesses using it span needs from day-to-day cash flow to operational expansion, and the company says the structured process is aimed at owners who may lack the time or resources to evaluate multiple lenders on their own.",
      "For a Florida owner, a matching platform and a lender are different doors, and the difference decides what to expect. A match introduces a file to lenders; each lender still underwrites on its own rules, asks for its own records, and sets its own price — and a platform's requested-loan total says nothing about any one business's approval odds. The readiness work is unchanged by which door an owner knocks on first: a clear purpose for the money, current financial records, and a repayment story a lender can follow. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
      alt: "Two business people shaking hands after reaching an agreement",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "DirectLend AI announcement, reported by Unspoiled News (Global News Lines)",
    sourceDateLabel: "December 30, 2026",
  },
  {
    dateISO: "2027-01-01",
    slug: "news-sba-january-2027-rate-caps-full-table.html",
    lane: "National & World",
    standfirst: "January SBA 7(a) applications are measured against prime on the first business day of January — at 7.25% prime the variable ceilings run from 10.25% above $350,000 to 13.75% on loans of $50,000 or less, fixed ceilings reach 15.25%, and December's 504 CDC rates were about 6.66% for 25 years.",
    dateLabel: "January 1, 2027",
    headline: "January's full SBA rate ceilings, by loan size: 10.25% to 13.75% variable, up to 15.25% fixed, at a 7.25% prime",
    body: [
      "This page reported on December 30 that the largest SBA loans face a 10.25% variable ceiling in January; the full table by loan size is the new-year version of that story. The bank prime loan rate rose from 7.00% to 7.25% on December 10, 2026, after the Federal Reserve raised its target range on December 9 — the Federal Reserve's H.15 release shows prime at 7.00% on December 9 and 7.25% from December 10 onward. Because SBA 7(a) ceilings are prime plus a maximum spread, and because an application is measured against the prime in effect on the first business day of the month the SBA receives it, January applications carry the higher base. If prime holds at 7.25% into that first business day, the variable-rate ceilings are 13.75% on loans of $50,000 or less (prime plus 6.5), 13.25% from $50,001 to $250,000 (plus 6.0), 11.75% from $250,001 to $350,000 (plus 4.5) and 10.25% above $350,000 (plus 3.0). The maximum 7(a) loan amount is $5 million.",
      "Fixed-rate ceilings sit higher, because the lender carries the rate risk for the whole term: at a 7.25% prime they are 15.25% on loans of $25,000 or less, 14.25% from $25,001 to $50,000, 13.25% from $50,001 to $250,000 and 12.25% above $250,000 — a quarter point above December's fixed ceilings across the board. Not every SBA product moves with prime. The CDC portion of a 504 loan prices from Treasury yields at a monthly debenture sale and is fixed for the life of the loan; December 2026 CDC effective rates were about 6.66% for 25 years, 6.65% for 20 years and 6.58% for 10 years, on the CDC share of a project only, with the bank's first mortgage priced separately. SBA microloans, up to $50,000 through nonprofit intermediaries, typically run about 8% to 13%.",
      "The payment math shows why the spread matters more than the calendar. On a $400,000 loan repaid over 10 years, the payment at December's 10.00% ceiling is about $5,286 a month and at January's 10.25% ceiling about $5,342 — roughly $56 more a month. A $50,000 loan over 10 years moves from about $761 at 13.50% to about $769 at 13.75%. A ceiling is not a quote: lenders can and do price below it on credit, time in business, collateral and cash flow, so the questions that protect an owner are the article's own checklist — ask for the spread in writing, not just the rate; confirm which month's base rate applies; price the fixed option as well; add the guaranty and servicing fees to the comparison; and stress-test cash flow at prime plus another full point before signing. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      alt: "Business people reviewing paperwork and plans together at a table with laptops",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "19ADM, SBA loan rates 2027, reporting SBA 7(a) ceilings, the Federal Reserve H.15 release and NerdWallet's December 2026 summary",
    sourceDateLabel: "Updated January 1, 2027",
  },

  {
    dateISO: "2026-12-31",
    slug: "news-florida-fall-flooding-bridge-loans-close-jan-1.html",
    lane: "Florida & Local",
    standfirst: "FloridaCommerce's Emergency Bridge Loan Program for businesses hurt by the 2026 Fall Flooding takes applications only through January 1, 2027 — up to $100,000 at zero interest (up to $150,000 for agriculture and aquaculture) across 21 counties, and the window closes sooner if the $10 million runs out.",
    dateLabel: "December 31, 2026",
    headline: "Last call for Florida's zero-interest flood bridge loans: the $10 million program for fall-flooding businesses closes January 1",
    body: [
      "Florida owners hurt by the 2026 Fall Flooding have one day left on a state door that does not stay open. FloridaCommerce activated the Florida Small Business Emergency Bridge Loan Program with $10 million available, and applications run through January 1, 2027, or until all available funds are exhausted, whichever comes first. Eligible businesses, including sole proprietors, sit in 21 counties: Brevard, Broward, DeSoto, Duval, Flagler, Glades, Hardee, Hendry, Highlands, Indian River, Lake, Martin, Miami-Dade, Monroe, Okeechobee, Palm Beach, Putnam, Seminole, St. Johns, St. Lucie and Volusia. The trigger is specific: the business must have experienced economic injury or physical damage due to the 2026 Fall Flooding.",
      "The terms are plain. Eligible small businesses may apply for up to $100,000, and agriculture and aquaculture businesses may apply for up to $150,000. The loans are short-term and zero-interest, and they are personal loans using State of Florida funds — not grants, and every dollar must be repaid by the approved applicant. Their purpose is in the name: to bridge the gap between the disaster and the longer-term recovery funding, such as a federal or commercial loan, an insurance claim, or other resources. FloridaCommerce administers the program alongside its fiscal administrator, Florida First Capital Finance Corporation. Reporting on the program's published rules adds that private, for-profit businesses with up to 100 workers may apply, the borrowing owners must hold at least 51% of the business with a credit score of 600 or higher, and the repayment period is one year.",
      "This is a different activation from the Hurricane Isaias bridge-loan window this page reported in November, which closed November 25 — different storm, different counties, different deadline. For an owner in one of the 21 counties whose fall flooding cost revenue or damaged the premises, the practical point is the calendar: the file that can still move is the one filed by January 1, with damage and revenue records ready to show. A bridge loan is a request for a decision under the program's rules, not a guarantee of one. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      alt: "The storefront of a small retail business on a main street",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "FloridaCommerce, activation of the Florida Small Business Emergency Bridge Loan Program for the 2026 Fall Flooding",
    sourceDateLabel: "November 23, 2026",
  },
  {
    dateISO: "2026-12-31",
    slug: "news-sba-courts-inactive-lenders-2027.html",
    lane: "National & World",
    standfirst: "Of about 5,000 institutions holding an SBA lending agreement, 3,500 make no SBA loans at all and only about 1,200 to 1,500 lend actively — so for 2027 the agency is recruiting community banks, with loan origination on its new platform opening to all lenders by January 1.",
    dateLabel: "December 31, 2026",
    headline: "The SBA is courting 3,500 lenders that signed up to make its loans and make none — and its new loan system opens to every lender January 1",
    body: [
      "The country's main small-business loan guarantee has a bench problem. Of about 8,000 banks, credit unions and savings and loans, about 5,000 hold a lending agreement with the U.S. Small Business Administration — the contract that lets them make SBA loans — but 3,500 of them are not making SBA loans at all. Only about 1,200 to 1,500 institutions are actively making SBA loans, and about 2,300 have SBA loans on their books, a group that includes lenders that used to lend and stopped. According to remarks this month from Thomas Kimsey, the SBA's associate administrator, one of the agency's top goals for 2027 is drawing more community banks into making SBA loans, and it wants both kinds back: lenders that drifted away, and community banks that have never made one.",
      "The pitch leans on a new online platform. It became mandatory on October 1, 2026 for secondary market guaranty sales — when a lender sells the guaranteed part of an SBA loan to investors to free up cash for more lending. The SBA announced loan origination on the platform on November 5, and all lenders will have access by January 1, with thousands of loans already through it. The agency is also telling banks two things meant to calm their nerves: much of what it asks for is already sitting in the bank's own credit file, and guaranty denials — where the SBA refuses to honor its guarantee — are, in its words, very few and far between. The SBA has not said how many lenders it hopes to add in 2027, or whether it will offer anything beyond the new platform to bring them in.",
      "An SBA loan is made by a private lender, with the SBA guaranteeing part of it, which is why the number of active lenders matters to an owner: more lenders making these loans means more doors to ask at, and asking around is how an owner compares price. If you plan to borrow in 2027, the simple question for your own bank or credit union is whether it makes SBA loans; if it holds an agreement but does not use it, the agency is now pushing it to start, and its system opens to that lender from January 1. A lender joining the program still reviews each application on its own rules, and a wider bench is not an approval for any one business. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      alt: "A modern office building seen from street level",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "Do Not Pay Interest, reporting remarks by SBA Associate Administrator Thomas Kimsey",
    sourceDateLabel: "December 30, 2026",
  },
  {
    dateISO: "2026-12-31",
    slug: "news-equifax-lending-falls-defaults-lowest.html",
    lane: "National & World",
    standfirst: "Equifax's Small Business Lending Index fell 10.2% from September to October and 12% year over year, while defaults slipped to 3.05%, down 0.26 points from a year earlier — lenders are choosier, and the borrowers they have are paying.",
    dateLabel: "December 31, 2026",
    headline: "Small-business lending fell 10.2% in October, but defaults dropped to 3.05% — the lowest since December 2023",
    body: [
      "Small businesses took on noticeably less new credit this fall. Equifax's Small Business Lending Index, which tracks new commercial loans and leases, dropped 10.2% from September to October 2026 and was 12% lower than a year earlier. Equifax says October's drop largely reversed an unusually strong September, and the longer view is milder but still points down: over the past 12 months the index averaged about 6% lower than the year before, which the report ties to tighter credit for small firms.",
      "The same December report carries the encouraging side. Defaults slipped to 3.05%, the lowest level since December 2023 and down 0.26 points from a year earlier. Late payments barely moved: loans 31 to 90 days past due stood at 1.68%, up one hundredth of a point from September, and loans 91 to 180 days past due eased to 0.72%. Bank data points the same mixed way — the Kansas City Fed's survey, published December 17, found new small-business term loans at banks up 12.8% from a year earlier while new credit lines fell 3.5%, and the National Federation of Independent Business says owners paid an average of 8.9% on short-term loans in November, up from 8.5% in October, before the Federal Reserve's December 9 increase.",
      "For an owner planning to apply in 2027, the two facts belong together: lenders are being choosier, yet the borrowers they have are performing well, so a well-prepared application can still stand out. The report's preparation advice is the readiness work this page returns to: close the 2026 books early and bring the profit-and-loss statement, balance sheet and cash flow current; work out whether cash flow covers the payment before applying; pay down balances where possible; and check both personal and business credit reports for errors a few weeks ahead, because corrections take time. None of that changes a lender's decision by itself — it makes the file readable when the decision is made. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      alt: "Business people reviewing paperwork and plans together at a table with laptops",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "American Business Center, reporting Equifax's Small Business Lending Index and Main Street Lending Report for December 2026",
    sourceDateLabel: "December 30, 2026",
  },

  {
    dateISO: "2026-12-30",
    slug: "news-sba-california-storm-disaster-loans.html",
    lane: "National & World",
    standfirst: "The SBA's December 29 declaration for the late-November storms in Kern, Los Angeles, Santa Barbara and Ventura counties opens business loans of up to $2 million at rates as low as 4% — physical-damage applications due February 26, 2027, economic-injury applications due September 28, 2027.",
    dateLabel: "December 30, 2026",
    headline: "SBA opens disaster loans for California storm-hit businesses, with deadlines running into 2027",
    body: [
      "The U.S. Small Business Administration announced on December 29, 2026 that low-interest federal disaster loans are available to California businesses, private nonprofits and residents hit by the storms of November 30 to December 4, 2026. The declaration, issued in response to a December 21 request from the California Governor's Office of Emergency Services, covers Kern, Los Angeles, Santa Barbara and Ventura counties. Businesses and nonprofits may borrow up to $2 million to repair or replace disaster-damaged or destroyed real estate, machinery and equipment, inventory and other business assets, and applicants may also be eligible for a loan increase of up to 20% of verified physical damage for mitigation work such as strengthening structures against storm damage.",
      "The working-capital door is the wider one. The SBA's Economic Injury Disaster Loan program is open to eligible small businesses, small agricultural cooperatives and private nonprofits — including faith-based organizations — that suffered financial losses from the disaster, even if the business itself took no physical damage. Those loans can pay fixed debts, payroll, accounts payable and other bills that could not be paid because of the disaster. Interest rates are as low as 4% for businesses, 3.75% for nonprofits and 3.125% for homeowners and renters, with terms up to 30 years, and no interest accrues and no payments are due until 12 months from the first disbursement. The SBA determines eligibility and sets each loan's amount and terms based on the applicant's financial condition.",
      "The two deadlines are the dates to hold: physical-damage applications are due February 26, 2027, and economic-injury applications are due September 28, 2027. This is a California declaration, and this page makes no claim that it covers any Florida business — it is reported here because the same two-door structure, physical damage first and economic injury on a longer clock, is how SBA disaster lending worked for Florida Panhandle businesses after Hurricane Isaias, whose own economic-injury deadline runs to July 27, 2027. An owner anywhere learns the same lesson from both declarations: the working-capital door stays open far longer than the damage door, but it still closes, and the file that moves is the prepared one. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      alt: "The storefront of a small retail business on a main street",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "U.S. Small Business Administration, disaster declaration for the 2026 late November to early December California storms",
    sourceDateLabel: "December 29, 2026",
  },
  {
    dateISO: "2026-12-30",
    slug: "news-sba-variable-rate-cap-january-2027.html",
    lane: "National & World",
    standfirst: "With prime at 7.25% after the Federal Reserve's December 9 increase, the most a lender can charge on a variable SBA 7(a) loan above $350,000 becomes 10.25% in January 2027 — and since October 1, an SBA loan can refinance a merchant cash advance only if it was converted to a term loan and paid for at least 24 months.",
    dateLabel: "December 30, 2026",
    headline: "January's SBA variable-rate ceiling rises to 10.25% as the prime rate reaches 7.25%, and a narrow door opens for refinancing old cash advances",
    body: [
      "Owners with a variable-rate business loan will feel the Federal Reserve's December decision in January. The Fed raised its target range by 0.25 points in September and again on December 9, 2026, ending the year at 4% to 4.25%, and the prime rate — the base many business loans are priced from — is now 7.25%. Because the SBA's rate rule uses the prime rate in effect on the first business day of the month, the maximum a lender can charge on a variable 7(a) loan above $350,000 becomes 10.25% in January 2027, up from 10% in December 2026. On a $500,000 loan over 10 years, that quarter-point moves the payment by about $69 a month. These are maximums; a lender can quote less.",
      "A second rule change matters to owners carrying expensive short-term debt. On October 1, 2026, a new version of the SBA's lending rules, SOP 50 10 8.1, took effect. The version in force since June 2025 did not allow an SBA loan to pay off a merchant cash advance at all. The new one allows it only when all three of these are true: the advance has been converted to a term loan, that term loan has been paid down for at least 24 months, and the business has taken no new advance or similar agreement since the conversion. An advance that is still active does not qualify — and a conventional bank loan, which carries no SBA guarantee, can pay off an active advance if the bank agrees.",
      "The practical steps follow from the two rules. If you hold a variable-rate loan, ask your lender when the rate resets and what the new payment will be, in dollars, before January's statements arrive. If you hold an old advance, check whether it was ever converted to a term loan and when — that date decides whether the SBA refinance door is open to you at all in 2027. Neither rule changes what any owner already agreed to pay on a fixed agreement. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      alt: "Business people reviewing paperwork and plans together at a table with laptops",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "Today Capital Group, small business funding news 2026 roundup, reporting Federal Reserve and SBA rules",
    sourceDateLabel: "December 29, 2026",
  },
  {
    dateISO: "2026-12-30",
    slug: "news-south-florida-local-loan-programs-miami.html",
    lane: "Florida & Local",
    standfirst: "A current roundup of Miami-Dade County programs lists RISE Miami-Dade at up to $75,000 priced at prime minus 1% for owners with a 620+ score and two years on Sunbiz, the Ascendus Florida SSBCI loan at $5,000–$100,000 at 8.99% fixed with a 575 FICO floor, and Miami Bayside Foundation at 6% for $5,000–$125,000.",
    dateLabel: "December 30, 2026",
    headline: "South Florida's local loan doors, in plain terms: Miami-Dade programs publish their rates, score floors and fees",
    body: [
      "Most Florida owners meet funding first through a local program, not a national headline, so the published terms of Miami-Dade County's local doors are worth reading slowly. RISE Miami-Dade, run through Dade County Federal Credit Union, offers up to $75,000 priced at prime minus 1%, over 60 months — up to 72 months for $75,000 loans — for businesses located in Miami-Dade County with Sunbiz registration of at least two years, gross sales under $5 million, fewer than 50 workers and an owner credit score of 620 or higher, with no bankruptcy or foreclosure in the preceding three years. The Ascendus Florida SSBCI loan offers $5,000 to $100,000 at a fixed 8.99% over up to 60 months for Florida businesses operating at least one year, with revenue under $5 million in one of the last three fiscal years, fewer than 50 employees and a minimum FICO score of 575. Miami Bayside Foundation offers $5,000 to $125,000 — up to $250,000 in certain circumstances — at 6%, for for-profit corporations in Miami-Dade, Broward or Monroe counties, with a 20% cash match for businesses under one year old.",
      "The fees are part of the price, and this roundup publishes them for the Ascendus loan: a $200 application fee, a closing fee of 5% on loans below $20,000 or 4% above that, a $30 direct-deposit fee, an $80 UCC filing fee, Florida documentary stamp tax of $0.35 per $100 borrowed, and a $150 DMV fee when proceeds buy a vehicle. Florida law helps an owner compare offers like these: the Florida Commercial Financing Disclosure Law requires providers of covered commercial financing to disclose key costs and repayment terms before the transaction is finalized. A published interest rate is not necessarily an APR, and fees raise the total cost of any offer — compare the total dollars, not the headline rate alone.",
      "None of these programs is automatic, and the roundup is a comparison page, not a lender: each program reviews the business's records, cash flow and owner profile on its own rules, and some doors are narrow by design — Miami Bayside excludes sole proprietorships, and the South Florida Regional Planning Council's revolving loan fund, at $25,000 to $500,000, requires evidence of an attempted bank loan, 10% to 20% owner equity and a bank holding the first lien. The readiness work is the same for every door on this list: know exactly what the money is for, keep registrations and financial records current, and be able to show how the loan would be repaid. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
      alt: "Two business people shaking hands after reaching an agreement",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "Business Loans Agency, small business loans in Miami, Florida — program terms roundup",
    sourceDateLabel: "Updated December 28, 2026",
  },

  {
    dateISO: "2026-12-29",
    slug: "news-sba-lending-slips-smaller-loans.html",
    lane: "National & World",
    standfirst: "Small businesses received 62,205 SBA 7(a) and 504 loans totalling $39.5 billion in fiscal 2026 — and an independent analysis found loans under $500,000 fell 38%, the sharpest pullback in the program.",
    dateLabel: "December 29, 2026",
    headline: "SBA lending slips in fiscal 2026, and smaller loans fall the hardest",
    body: [
      "Small businesses received 62,205 loans totaling $39.5 billion through the U.S. Small Business Administration's 7(a) and 504 programs in the fiscal year ended October 31, 2026, and an independent analysis by Lumos, an SBA analytics platform, found that loans under $500,000 fell 38%. That is a step down from fiscal 2025, which set a record with 84,400 loans under the same two programs valued at $44.8 billion. The SBA attributed part of the following year's decrease to a 43-day federal shutdown that halted lending.",
      "The rules around those loans changed at the same time. The SBA tightened credit standards, lowered the threshold for streamlined underwriting from $500,000 to $350,000, and required full U.S. citizen ownership for the 7(a) and 504 programs, with that ownership rule later extended to the microloan program, whose loans can reach $50,000. In the other direction, the borrowing cap discussed in the report rose from $5 million to $10 million, and the agency proposed expanding the size thresholds for businesses that qualify as small. About 60% of the agency's lending reaches businesses with six or fewer employees, the SBA has said.",
      "For an owner, the practical lesson is preparation, not panic. Stricter credit checks mean a lender will look closely at payment history and clean, current financial records before it looks at anything else. A business that may need credit in 2027 does well to get its books, tax returns, and credit picture in order before it applies, and to understand that smaller requests are facing the sharpest pullback. A review of readiness can help an owner see where a file is weak — it does not guarantee that any lender will approve a loan. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      alt: "A modern office building seen from street level",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "Financiora, reporting SBA fiscal 2026 totals and a Lumos analysis of loans under $500,000",
    sourceDateLabel: "December 28, 2026",
  },
  {
    dateISO: "2026-12-29",
    slug: "news-bank-approvals-financials-top-denial.html",
    lane: "National & World",
    standfirst: "The Kansas City Fed's third-quarter survey of 145 banks found approvals down 2 points at large and midsized banks — and borrower financials named as the most common reason for a denial, at about 66%.",
    dateLabel: "December 29, 2026",
    headline: "Banks are still lending, but approvals slipped and financials are the top reason for a no",
    body: [
      "The Federal Reserve Bank of Kansas City's Small Business Lending Survey for the third quarter of 2026, released December 17, 2026, covered 145 banks that reported more than $73 billion in small business loans. On net, about 16% of respondents reported tightening credit standards, continuing a long trend, and on net about 10% said applicant credit quality had declined — a trend the Kansas City Fed dates to the second quarter of 2022. Application approval rates fell by 2 percentage points from the prior quarter at both large and midsized banks, while small bank approval rates stayed relatively stable; year over year, midsized banks reported the largest change, from 81% to 75%.",
      "Lending itself did not stop. Compared with the second quarter, total new small business loans increased 5.3%, with new term loans up 9.1% and new credit lines down 3.8%. Compared with the third quarter of 2025, total new loans increased 7.8%, with new term loans up 12.8% partly offset by a 3.5% decrease in new credit lines, while outstanding small business loan balances were basically unchanged quarter over quarter and up 2.4% year over year. Median total credit line usage eased slightly, from 40.2% to 39.6%.",
      "Rates moved up on new term loans in the quarter. The Kansas City Fed reported that median variable rates offered at urban banks remained the highest, at 7.2%, up 19 basis points quarter over quarter, while variable rates at rural banks remained the lowest, at 6.8%. This survey covers the third quarter, so it does not capture the Federal Reserve's later December decision.",
      "The clearest takeaway for owners is what banks say when they turn someone down. About 66% of respondents said borrower financials were the most common reason for denying a loan, ahead of credit history and collateral. Clean, reconciled financial statements are the part of an application an owner controls most directly. Getting financials in shape before applying can improve how a file reads to a lender, but it is not a promise of approval. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
      alt: "A pen resting on signed paperwork on a desk",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "Federal Reserve Bank of Kansas City, Small Business Lending Survey, Q3 2026",
    sourceDateLabel: "Released December 17, 2026",
  },
  {
    dateISO: "2026-12-29",
    slug: "news-florida-sba-disaster-loans-eidl-open.html",
    lane: "Florida & Local",
    standfirst: "For Panhandle businesses hit by Hurricane Isaias, the SBA physical-damage deadline was December 28 — but economic-injury applications stay open until July 27, 2027, with more than $26 million already approved.",
    dateLabel: "December 29, 2026",
    headline: "Florida Panhandle businesses: the SBA disaster-loan physical-damage deadline was December 28, and the economic-injury door stays open into 2027",
    body: [
      "For Florida Panhandle businesses hit by Hurricane Isaias, which struck during the incident period of October 6-12, 2026, the deadline to apply for SBA low-interest disaster loans for physical damage was Monday, December 28, 2026. The SBA said on December 15, 2026 that it had already approved more than $26 million in disaster loans as of December 14 — more than $23.6 million in home and personal property loans and more than $2.4 million in business physical damage and economic injury loans. A presidential major disaster declaration for Florida (FEMA-4955-DR) was issued October 27, 2026, and the SBA declaration is FL-20045.",
      "The counties eligible for both physical damage loans and Economic Injury Disaster Loans (EIDL) are Bay, Escambia, Gulf, Holmes, Okaloosa, Santa Rosa, Walton, and Washington. Calhoun, Franklin, Jackson, and Liberty counties in Florida are eligible for EIDL only, meaning working-capital help for payroll, rent, and fixed debts when the disaster caused economic injury even without physical damage. Businesses of any size and most private nonprofits may borrow up to $2 million for disaster-damaged real estate, machinery, equipment, inventory, and other business assets not fully covered by insurance, with rates as low as 4% for businesses and terms up to 30 years, and no interest accruing and no payments due for 12 months from first disbursement.",
      "The second clock matters most for Panhandle owners who missed the first one: economic injury applications are due July 27, 2027, and the SBA states it will accept applications for 60 days after each deadline. Owners should treat that grace period as a safety net, not a plan, and file as early as they can. The SBA determines eligibility and sets each loan's amount and terms based on the applicant's financial condition, so applying is a request for a decision — not a guarantee of one. Vaultara Capital charges no advance fees, and a review is not a promise of approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      alt: "The storefront of a small retail business on a main street",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "eLoanTree, reporting SBA statements of November 30 and December 15, 2026",
    sourceDateLabel: "December 23, 2026",
  },

  {
    dateISO: "2026-11-20",
    slug: "news-florida-emergency-bridge-loans.html",
    lane: "Florida & Local",
    standfirst: "FloridaCommerce has $10 million in short-term, zero-interest bridge loans open for small businesses hurt by Hurricane Isaias in 30 Florida counties \u2014 applications close November 25, 2026, or when the money runs out.",
    dateLabel: "November 20, 2026",
    headline: "Time-sensitive: Florida\u2019s zero-interest emergency bridge loans for storm-hit businesses close November 25",
    body: [
      "FloridaCommerce has activated the Florida Small Business Emergency Bridge Loan Program, making $10 million available to small businesses impacted by Hurricane Isaias. The loans are open to businesses in 30 designated counties, including Escambia, Santa Rosa, Hillsborough, Pinellas and Pasco. A bridge loan is exactly what its name says: short-term money that carries a business across the gap between a disaster and the longer-term recovery funding \u2014 an insurance payout, a federal disaster loan, or a commercial loan \u2014 that takes longer to arrive.",
      "The terms are as plain as state lending gets. Eligible small businesses, including sole proprietors, can apply for up to $100,000, and agriculture and aquaculture businesses can apply for up to $150,000. The loans are zero-interest and short-term, and they are loans, not grants: every dollar must be repaid. FloridaCommerce runs the program with Florida First Capital Finance Corporation as its fiscal administrator. The deadline is the sharp edge of this story: applications are open through November 25, 2026, or until all funds are exhausted, whichever comes first.",
      "For a Florida owner whose business took storm damage, the useful lesson is that bridge money rewards the prepared. The businesses that move first are the ones that can already show what the storm cost them \u2014 damage records, revenue interruption, and organized financials \u2014 rather than starting that paperwork while the window is closing. If your business was hurt by Hurricane Isaias and sits in one of the designated counties, the calendar matters more than the brochure: five days remain from the date of this briefing. Applications run through FloridaCommerce\u2019s Disaster Recovery program pages at FloridaJobs.org. This news is information only: Vaultara Capital charges no advance fees, and a review is not a promise of financing or approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      alt: "The storefront of a small retail business on a main street",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "FloridaCommerce",
    sourceDateLabel: "October 2026",
  },
  {
    dateISO: "2026-11-20",
    slug: "news-sba-100-billion-fy26.html",
    lane: "National & World",
    standfirst: "The SBA guaranteed 62,205 7(a) and 504 loans worth $39.5 billion in fiscal 2026 \u2014 the third-highest volume in agency history \u2014 despite a 43-day shutdown that froze lending for nearly two months.",
    dateLabel: "November 20, 2026",
    headline: "SBA closes fiscal 2026 with $100 billion delivered and its third-highest loan volume ever",
    body: [
      "On November 2, 2026, the U.S. Small Business Administration announced that it closed fiscal year 2026 \u2014 the year that ended September 30 \u2014 with $100 billion in capital and related assistance delivered through its flagship programs. The core of that total is guaranteed lending: the SBA backed 62,205 loans under its 7(a) and 504 programs, totaling $39.5 billion. The agency calls that the third-highest lending volume in its history, building on a record-setting fiscal 2025.",
      "The split shows where the money went. The 7(a) program, the SBA\u2019s general-purpose loan guarantee used for working capital, equipment and acquisitions, approved 56,130 loans totaling $32.4 billion. The 504 program, aimed at owner-occupied real estate and heavy equipment, approved 6,075 loans totaling $7.1 billion \u2014 together, about 1,350 small-business loans a week. Beyond the two loan programs, the Small Business Investment Company (SBIC) program closed the year with a record $60 billion in combined private capital and SBA leverage, the SBA supported more than 9,700 startups with $6.5 billion in financing, and it disbursed $192 million in disaster loans.",
      "The number deserves one piece of context before any owner reads it as a forecast. The year included a 43-day federal shutdown that halted SBA lending; the agency estimates it could not guarantee roughly $170 million in loans each business day of that freeze, about $5 billion in financing that otherwise could have been approved. For a Florida business owner, the practical reading is narrower and more useful: the country\u2019s main small-business lending door is open, busy, and processing at near-record pace \u2014 which means the applications that move are the prepared ones, with a clear purpose for the money, organized records, and a repayment story a lender can follow. This news is information only: Vaultara Capital charges no advance fees, and a review is not a promise of financing or approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      alt: "A glass office building facade seen from below against the sky",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "U.S. Small Business Administration",
    sourceDateLabel: "November 2, 2026",
  },
  {
    dateISO: "2026-11-20",
    slug: "news-sba-tighter-credit-box-fy27.html",
    lane: "National & World",
    standfirst: "A second round of SBA underwriting rules took effect October 1, 2026: CPA earnings reports for bigger acquisitions, stricter debt-service tests, a cap on non-cash equity, and approvals judged on trailing earnings, not projections.",
    dateLabel: "November 20, 2026",
    headline: "SBA loans enter fiscal 2027 under a tighter credit box: four rules that got stricter on October 1",
    body: [
      "The U.S. Small Business Administration opened fiscal year 2027 on October 1, 2026 with a second round of tighter underwriting rules for its 7(a) and 504 loan programs, as American Banker reported on October 9, 2026. A \u201ccredit box\u201d is the set of standards lenders use to decide which applications qualify \u2014 the box this story describes is the one every SBA application now has to fit inside. The new rules land on top of an earlier revision from June 2025, which reinstated a 10% equity injection for startup and change-of-ownership financing and tightened personal-guarantee and small-dollar loan rules.",
      "Four things got harder for borrowers. First, anyone seeking more than $3 million for a business acquisition must obtain a CPA-prepared quality-of-earnings report \u2014 an independent review of whether the target company\u2019s reported profits are real and repeatable. Second, lenders must apply stricter debt-service requirements, meaning the business\u2019s cash flow must cover its loan payments by a wider margin. Third, non-cash sources such as a seller note can cover no more than half of the required 10% equity injection: on a $1 million purchase, the injection is $100,000, and at most $50,000 of it can be non-cash. Fourth, underwriting decisions must rest on trailing earnings \u2014 the business\u2019s actual historical results \u2014 rather than on forward-looking projections.",
      "The agency\u2019s stated aim is restoring prudent lending standards after a looser period, and the effect is already visible in the numbers: American Banker reported that fiscal 2026 lending fell across both flagship programs, with 7(a) dollar volume down by a double-digit percentage. For a Florida owner, the preparation lesson is concrete. Clean up the trailing financials before applying, because history is now the application. Document where the cash part of your equity injection comes from. Run the debt-service math on past earnings, not on the growth you plan \u2014 if the deal only works on projections, it does not work under these rules. This news is information only: Vaultara Capital charges no advance fees, and a review is not a promise of financing or approval."
    ],
    image: {
      src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
      alt: "A pen resting on a signed business agreement on a desk",
      credit: "Photo via Unsplash \u2014 free-license library photo",
    },
    source: "American Banker, reported by Novo",
    sourceDateLabel: "October 9, 2026",
  },

  {
    dateISO: "2026-11-11",
    slug: "news-bizcap-credit-facility.html",
    lane: "National & World",
    standfirst: "A Miami lending marketplace lined up $175 million of new capacity for small and midsize business loans — and the preparation lesson it holds for Florida owners.",
    dateLabel: "November 11, 2026",
    headline: "Bizcap opens a $175 million credit facility to lend more to small and midsize businesses",
    body: [
      "On November 11, 2026, Bizcap, a direct lender and lending marketplace based in Miami, announced that it had closed a $175 million credit facility. The facility is there to expand the fast, flexible funding Bizcap offers small and mid-sized businesses across the United States and Canada. According to the company, it has already provided more than $5 billion in funding to over 100,000 businesses, and this new facility is meant to grow that reach.",
      "A credit facility, in plain words, is funding a lender lines up for itself so it can keep lending to others. The $175 million is not a loan to any one business, and it does not approve any single application. It is capacity sitting behind many future loans, which matters because a lender can only say yes as long as it has money ready to lend. When a lender adds capacity of this size, it is a sign that money is still being aimed at businesses of this size rather than only at large companies.",
      "For a Florida business owner, the useful lesson is about preparation, not about this one lender. Fresh capacity still gets reviewed the same way as any funding: the lender looks at what the money is for, whether the business records are organized, and how the loan would be repaid. An owner who can explain a clear purpose, show tidy financial records, and point to realistic repayment is the owner best placed when new capacity opens up. This news is information only: Vaultara Capital charges no advance fees, and a review is not a promise of financing or approval.",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
      alt: "Two business people shaking hands after reaching an agreement",
      credit: "Photo via Unsplash — free-license library photo",
    },
    source: "Bizcap announcement",
    sourceDateLabel: "November 11, 2026",
  },
  {
    dateISO: "2026-11-06",
    slug: "news-florida-funding-doors.html",
    lane: "Florida & Local",
    standfirst: "State-backed SSBCI money is moving through Florida lenders, SBA 504 loans reach up to $5.5 million, and the Rebuild Florida Business Loan Fund revolves to the next business in line.",
    dateLabel: "November 6, 2026",
    headline: "Florida funding doors: SSBCI money is moving, and SBA 504 loans reach up to $5.5 million",
    body: [
      "On November 6, 2026, the Florida Business Development Corporation set out how several state-backed and federal funding doors are working for Florida small businesses right now. Florida routes federal State Small Business Credit Initiative money, known as SSBCI, through participating Florida lenders, with FloridaCommerce administering the program and a $142 million first tranche ready. The same corporation also works with SBA 504 loans and the Rebuild Florida Business Loan Fund.",
      "The numbers are worth reading slowly. The $142 million is a first tranche, meaning a first portion of program money moving through lenders rather than a grant paid directly to owners. SBA 504 loans can reach up to $5.5 million, and they are aimed at big, lasting purchases such as owner-occupied buildings and equipment. The Rebuild Florida Business Loan Fund began with $40 million, that money is now fully deployed, and the fund revolves: as earlier loans are repaid, the money is lent again to the next business in line.",
      "For a Florida owner, the practical point is that none of these programs is automatic, and each one carries its own eligibility rules. The doors are real, but they open through a lender review, so the work an owner can do today is the readiness work: know exactly what the money would be used for, keep business records organized and current, and be ready to show how the funding would be repaid. Starting that preparation before a conversation with a lender puts a business in a stronger position than starting it after. Vaultara Capital charges no advance fees, and no program mentioned here is a promise of approval.",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
      alt: "Business people reviewing paperwork and plans together at a table with laptops",
      credit: "Photo via Unsplash — free-license library photo",
    },
    source: "Florida Business Development Corporation",
    sourceDateLabel: "November 6, 2026",
  },
];
