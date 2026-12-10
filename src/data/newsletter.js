// The research letter: a weekly email newsletter whose issues also appear on
// the website (/newsletter). A developer adds each issue here; the same entry
// builds the web page and the email, so the two never differ.
// Read only through src/services/dataService.js.

export const newsletter = {
  name: "Research letter",
  topic: "Agriculture",
  description:
    "A short weekly letter on agriculture research: what new studies and official data show, what is still missing, and what it means in the field.",
  heroImg: "hero/agriculture.webp",
  signup: {
    eyebrow: "Weekly · Free",
    title: "Get the research letter in your inbox",
    text: "One email a week. No other emails, and you can unsubscribe at any time.",
    consent: "We only use your email to send the newsletter. We'll ask you to confirm first.",
  },
};

// Issue format (newest first is not required; the site sorts by date):
//   id            used in the URL (/newsletter/<id>) and to record who received it.
//                 Never change it after the issue is sent. Must not be "confirm" or "unsubscribe".
//   number        issue number shown as "Issue 03".
//   date          publication date, "YYYY-MM-DD".
//   topic         research-area key (energy / materials / environment / agriculture).
//   title, summary  summary is the lead paragraph, the list-page text and the email preview line.
//   cover         { img, position?, credit?, url? } — img is under public/media/.
//                 Use JPG or PNG: the email shows it too, and mail apps don't show WebP.
//   sections      [{ heading?, blocks: [] }]. Blocks are paragraphs, notes, lists,
//                 tables and figures, with **bold**, *italic* and [links](url) in
//                 any text. The format is described in src/lib/richText.js.
//   authors       optional list of writers' names, shown as "By …" under the header.
//   checkedByAuthors  true adds "· checked by the paper's authors" to that line.
//                 Only set it once the paper's authors have actually read the issue.
//   keyPoints     optional list of short points, shown as "In short" under the summary.
//   relatedPapers optional list of paper ids from publications.js.
//   sources       optional [{ label, href, note? }].
//   draft         true = visible only in local development (`npm run dev`), never
//                 on staging or the live site, and never sent to subscribers.
//                 Remove it when the issue is approved.

const ISSUE_01 = "newsletter/issue-01";
const doi = (id) => `https://doi.org/${id}`;

export const newsletterIssues = [
  {
    id: "china-wheat-2026",
    number: 1,
    date: "2026-12-09",
    topic: "agriculture",
    authors: ["the Research Team"],
    title: "China is the world's biggest wheat grower. Is its farming ready for a hotter, drier world?",
    summary:
      "What 98 studies, official data and news reports on the 2026 harvest tell us about forecasts, heat, water and soil.",
    // Photo: Unsplash (free licence), also used as the homepage hero's agriculture slide.
    cover: { img: `${ISSUE_01}/cover.jpg` },
    sections: [
      {
        blocks: [
          "In late May 2026, heavy rain fell on wheat in Hubei and Henan just before harvest. Even so, China's national wheat output for the year came in 0.6% higher than in 2025. That is China's wheat in one line: a steady surface, with weak spots underneath.",
          "This letter looks at those weak spots. We read 98 studies on four themes (yield forecasting, heat and drought, water, and soil) and checked them against official data and news. If you farm, trade grain, lend or insure, set policy, or do research, this is a plain-language map of what is known, what is new, and what is still missing.",
        ],
      },
      {
        heading: "Short answer: not yet, but not hopeless",
        blocks: [
          "China has kept its wheat harvest steady so far, even in 2026. But being ready for a hotter, drier world takes more than a good harvest. It means seeing bad years coming, having enough water, and knowing what the future holds. On those three, the picture is weaker.",
          "**We cannot yet see the bad years coming.** Wheat yield forecasts in China give one number, with no error range. They are least accurate in drought and heat years, which are the years people need them most.",
          "**Some of the water is borrowed.** In the worst parts of the North China Plain, wheat farming still draws more groundwater than nature puts back. The good news is that many wells are recovering. The deficit has not gone away, though.",
          "**The future points both ways.** Some studies project yield gains, others large losses. Which one happens depends on the region, the heat and the water.",
        ],
      },
      {
        heading: "The 2026 harvest in numbers",
        blocks: [
          "These figures come from official data and news, not from papers.",
          {
            type: "table",
            head: ["Measure", "2026", "Change on 2025"],
            rows: [
              ["Wheat output", "138.95 million tonnes", "+0.6%"],
              ["Planted area", "23.01 million hectares", "-0.3%"],
              ["Yield", "6,040 kg per hectare", "+0.9%"],
              ["Imports, January to July", "About 3.2 million tonnes", "+39%"],
            ],
          },
          {
            type: "note",
            text: "Sources: output, area and yield from the [National Bureau of Statistics](https://www.stats.gov.cn/english/PressRelease/202607/t20260713_1964103.html), where some western provinces are estimates; imports from the [US Department of Agriculture](https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Grain+and+Feed+Update_Beijing_China+-+People%27s+Republic+of_CH2026-0124), which also uses its own series and puts 2026/27 output at 141.0 million tonnes.",
          },
          "**If you step back from the single 2026 harvest and look at the last few years together, wheat output has been slowly rising.** Since 2020, the first official estimate each July has risen by about 1.1 million tonnes a year. Growth has been slowing, so we used a damped-trend model, which lets growth fade over time. It points to about 141 million tonnes by 2030, shown in red below, with a likely range of roughly 132 to 149. This is a normal-year picture only. It has not been tested in a drought or heat year, and it leaves out climate shocks, which is the gap this issue is about.",
          {
            type: "figure",
            src: `${ISSUE_01}/output-trend.png`,
            width: 1600,
            height: 944,
            alt: "Line chart of China's wheat output from 2020 to 2026 (131.7 to 139.0 million tonnes), with a red damped-trend projection to 2030 (about 140.9 million tonnes), a shaded approximate 95% range of about 132 to 149 million tonnes in 2030, and a dotted straight-line trend for comparison.",
          },
          "**What the line says.** From about 139 million tonnes in 2026, the red line rises to about 141 million by 2030. That is growth of only about 1.5% in four years. The line is a calm-weather path. In 2023, output fell by about 1.2 million tonnes in a single year, which wiped out more than a year of that trend growth. So one bad harvest can undo the gains, and this is where early warning matters. We found no official estimate of how much wheat China will need by 2030, so we can't say whether 141 million tonnes will be enough.",
          "**Treat the line with care.** Seven years is a thin base, and the model's settings sit at the edge of the range we tried. The figures are also first estimates from the July summer-grain bulletins, and the National Bureau of Statistics sometimes revises them later. The shaded band is wide for the same reasons.",
          "The rain hurt quality more than volume. Analysts say up to 7% of output may be downgraded ([Reuters via The Standard](https://www.thestandard.com.hk/china/article/333782/China-harvest-rains-dent-some-wheat-quality-may-spur-imports)). A USDA industry survey shows where output fell: down 6% in Hubei and Shandong, down 5% in Hebei, and up 3% in Anhui.",
          {
            type: "figure",
            src: `${ISSUE_01}/provinces.png`,
            width: 1600,
            height: 1137,
            alt: "Change in 2026 wheat output by province: Hubei -6%, Shandong -6%, Hebei -5%, Anhui +3%.",
          },
          "On the map below, red marks the provinces where output fell, green the one where it rose, and orange Henan, which was rain-hit but has no survey figure. The star marks the worst groundwater loss, in southern Hebei, and the blue provinces are where rain-fed wheat is projected to fall, covered later in this issue.",
          {
            type: "figure",
            src: `${ISSUE_01}/map.png`,
            width: 1600,
            height: 1597,
            alt: "Map of China's wheat belt. Hubei, Shandong and Hebei are red (2026 output down 5% to 6%), Anhui is green (up 3%), Henan is orange (rain hit, no survey figure), and the Southwest provinces are blue (rain-fed wheat projected to fall 18% to 29%). A star marks the largest groundwater loss in southern Hebei.",
          },
          "On policy, the 2026 minimum purchase price is RMB 2,380 per tonne. For 2027-2028, state buying is capped at 37 million tonnes a year ([NDRC notice](https://www.ndrc.gov.cn/fzggw/jgsj/jgs/sjdt/202610/t20261023_1408363.html)). The 2027-2028 price level is not yet confirmed.",
        ],
      },
      {
        heading: "Yesterday: what we knew",
        blocks: [
          "The problems were already visible, but the tools were crude.",
          `**Forecasting.** By 2020, satellites and machine learning could forecast wheat yield one to two months before harvest. Accuracy was good on average ([Wang 2020](${doi("10.3390/rs12111744")})) but weak in drought years ([Huang 2022](${doi("10.3390/rs14205280")})).`,
          `**Heat.** Heat after the ears appear explained about 29% of yield differences across 166 weather stations ([Liu 2013](${doi("10.1111/gcb.12442")})).`,
          `**Water.** On the North China Plain, winter wheat used the most groundwater of six irrigated crops, and normal farm irrigation lowered the water table by about 1.4 m a year ([Yang 2021](${doi("10.1016/j.fcr.2021.108364")})). Official data say the decline has since partly eased: the Ministry of Water Resources reports that provinces overusing groundwater fell from 21% in 2015 to 18% in 2025, and the overused volume fell 31.9% ([China Daily/Xinhua](https://www.chinadaily.com.cn/a/202507/04/WS68679b9ca31000e9a573a3da.html)).`,
          `**Soil.** Wheat took up only 30-33% of the nitrogen fertilizer applied, below the world average ([Bai 2022](${doi("10.1016/j.eja.2022.126557")})).`,
          { type: "note", text: "*Official-source check: found for water only. None found for forecasting, heat or soil.*" },
        ],
      },
      {
        heading: "Today: what the latest studies say",
        blocks: [
          "Models are getting better, but the weakest spots have not moved.",
          `**Forecasting models are getting deeper.** Newer neural-network models explain about 83-85% of the differences in yield between counties ([He 2026](${doi("10.11975/j.issn.1002-6819.202505114")}), [Wang 2026](${doi("10.12133/j.smartag.SA202605002")})). New data helps too, such as surface-water readings from the SWOT satellite ([Liu 2026](${doi("10.1080/15481603.2026.2761213")})). But official yield figures still come from the national survey, not from these models.`,
          `**Hot, dry, windy hours matter more.** One such event can cut county yield by up to 7.6% ([Jiang 2026, Nature Food](${doi("10.1038/s43016-026-01452-8")})). Most crop models still miss the loss from extreme heat days on the North China Plain ([You 2026](${doi("10.1016/j.agrformet.2026.111404")})).`,
          `**Groundwater use still exceeds recharge in the worst areas.** The gap is about 47 mm a year across the North China Plain and 97 mm in the worst area, driven mainly by wheat ([Jia 2026](${doi("10.1029/2025WR041114")})). Satellite gravity data show the largest losses in southern Hebei ([Ali 2026](${doi("10.1007/s41748-025-00976-6")})).`,
          {
            type: "figure",
            src: `${ISSUE_01}/groundwater.png`,
            width: 1600,
            height: 1219,
            alt: "Bar chart of groundwater use above recharge: 47 mm a year on the North China Plain on average, 97 mm in the worst-affected area.",
          },
          "This sits alongside good news. The Ministry of Water Resources reports that since 2015, shallow groundwater in parts of Beijing-Tianjin-Hebei is up 3.19 m and deep groundwater up 8.46 m ([China Daily/Xinhua](https://www.chinadaily.com.cn/a/202507/04/WS68679b9ca31000e9a573a3da.html)). Recovery in many wells and a deficit in the worst areas can both be true.",
          `**Irrigation cuts have a sweet spot.** Across 125 studies, cutting irrigation by about 27% caused almost no yield loss ([Ma 2026](${doi("10.1016/j.agwat.2026.110701")})).`,
          `**Soil tells a mixed story too.** Topsoil carbon rose under fertilizer, but losses of deeper carbon were larger ([Cui 2026](https://www.oaepublish.com/articles/cf.2026.03)). And salty irrigation water cuts wheat yield by about 16% on average ([Jiang 2026](${doi("10.3389/fpls.2026.1738026")})).`,
          { type: "note", text: "*Official-source check: found for the season numbers and groundwater. None found for forecasting models, hot-dry-wind losses, irrigation cuts, soil carbon or salinity.*" },
        ],
      },
      {
        heading: "Tomorrow: what is projected",
        blocks: [
          "The studies disagree, so planning needs ranges, not one number.",
          `On the Huang-Huai-Hai Plain, one study projects yield gains of 9-13% by mid-century under climate-model scenarios ([Xu 2024](${doi("10.3390/agriculture14030469")})). Another finds that drought could cut yield there by about a quarter ([Zhou 2026](https://onlinelibrary.wiley.com/doi/10.1111/jac.70186)). Rain-fed wheat in Southwest China could fall 18-29% ([Yang 2026](${doi("10.1016/j.agwat.2026.110856")})). By 2100, heat stress could cut irrigated winter wheat yield by about 7% and spring wheat by about 18% ([Yang 2017](${doi("10.1007/s10584-016-1866-z")})).`,
          {
            type: "figure",
            src: `${ISSUE_01}/projections.png`,
            width: 1600,
            height: 734,
            alt: "Projected wheat yield changes in China, from +13% to -29% depending on region and cause.",
          },
          `Water is just as split. In a high-emissions scenario, irrigation need on the North China Plain rises about 21% ([Wu 2024](${doi("10.3390/agronomy14061144")})), while in Xinjiang it falls 19-28% ([Gao 2025](${doi("10.1016/j.compag.2025.110604")})).`,
          { type: "note", text: "*Official-source check: no official wheat projection was found, in English or Chinese.*" },
        ],
      },
      {
        heading: "What is still missing",
        blocks: [
          "We counted the gaps across the evidence, so these have no outside source. The first three are really one problem, and in our view the most important: **honest, tested yield forecasts for hard years.**",
          {
            type: "figure",
            src: `${ISSUE_01}/gaps.png`,
            width: 1600,
            height: 812,
            alt: "Seven gaps, one big problem. Gaps 1 to 3 (forecasts have no error range, models rarely tested outside where built, weakest in extreme years) sit in a red box labelled as the top priority. Gaps 4 to 7 are below.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "**Forecasts have no error range.** Almost no recent wheat yield model in China says how uncertain its forecast is, so users cannot tell a safe forecast from a risky one.",
              "**Models are rarely tested outside where they were built.** Most use one province or field over a few years. On new years or regions, accuracy often drops sharply.",
              "**Forecasts are weakest in extreme years.** Errors rise in drought and heat years, when warnings matter most.",
              "**Water and groundwater studies do not meet.** Future irrigation studies report demand, not the effect on the aquifer.",
              "**Sensors detect but do not advise.** Drone and spectral models estimate crop nitrogen or soil water well, but rarely turn that into a fertilizer or irrigation amount.",
              "**Soil is missing from the future.** We found no study that projects soil salinity on wheat land under climate scenarios.",
              "**No review of machine-learning yield prediction for wheat in China** was found.",
            ],
          },
        ],
      },
      {
        heading: "What this means for you",
        blocks: [
          {
            type: "list",
            items: [
              "**Farm businesses, grain traders and food planners:** watch the weather as the ears appear, and treat any yield forecast as a guess unless it comes with an error range.",
              "**Lenders, insurers and policymakers:** ask for the error range before relying on a forecast, and plan for a range of outcomes.",
              "**Researchers:** the gaps above are open. The first three matter most.",
            ],
          },
        ],
      },
      {
        heading: "What to watch next",
        blocks: [
          {
            type: "list",
            items: [
              "The full-year national grain bulletin, due in mid-December.",
              "The 2027-2028 minimum purchase price.",
              "Spring 2027 weather as the ears appear, for hot, dry, windy days.",
            ],
          },
          "The next issue comes next week.",
        ],
      },
      {
        heading: "Words used in this issue",
        blocks: [
          {
            type: "list",
            items: [
              "**North China Plain, Huang-Huai-Hai Plain:** China's main wheat-growing lowlands in the north and east. The two names overlap.",
              "**Rain-fed:** grown on rainfall alone, with no irrigation.",
              "**Ears appear (heading):** the stage when wheat ears emerge. Heat at this stage does the most damage.",
              "**Error range:** the low-to-high band around a forecast, such as \"6,000 to 6,400 kg per hectare\".",
              "**Groundwater recharge:** water that rain and rivers put back into underground stores.",
            ],
          },
        ],
      },
      {
        heading: "How we made this issue",
        blocks: [
          "We used two kinds of sources. **Studies:** we screened 98 papers from their abstracts, in English only, and did not search Chinese-language databases. 37 of them are mainly about AI or machine learning, and about 45% use it in some way. This is a scan, not a formal systematic review. Most of the papers are from 2026 because we looked hardest at the last 12 months.",
          {
            type: "figure",
            src: `${ISSUE_01}/studies-by-year.png`,
            width: 1600,
            height: 1003,
            alt: "Line chart of the number of studies screened by publication year, 2013 to 2026. About 61 of 98 are from 2026, and 24 of those are AI/ML-focused.",
          },
          "**Official data and news:** we searched government statistics and notices (China's National Bureau of Statistics, NDRC and Ministry of Water Resources), the US Department of Agriculture, and news reports, to check the studies against what is happening on the ground. \"Today\" means studies from the last 12 months. Where we found no official source or news report for a claim, we say so in the source check under each section.",
        ],
      },
    ],
    relatedPapers: [],
    sources: [],
  },
];
