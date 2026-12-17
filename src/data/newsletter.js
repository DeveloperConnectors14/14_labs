// The newsletter: a weekly email newsletter whose issues also appear on
// the website (/newsletter). A developer adds each issue here; the same entry
// builds the web page and the email, so the two never differ.
// Read only through src/services/dataService.js.

export const newsletter = {
  name: "Newsletter",
  topic: "Agriculture",
  description:
    "A short weekly letter on agriculture research: what new studies and official data show, what is still missing, and what it means in the field.",
  heroImg: "hero/agriculture.webp",
  signup: {
    eyebrow: "Weekly · Free",
    title: "Get the newsletter in your inbox",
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
const ISSUE_02 = "newsletter/issue-02";
const doi = (id) => `https://doi.org/${id}`;

export const newsletterIssues = [
  {
    id: "china-wheat-2026",
    number: 1,
    date: "2026-12-10",
    topic: "agriculture",
    authors: ["the Research Team"],
    title: "China is the world's biggest wheat grower. Is its farming ready for a hotter, drier world?",
    summary:
      "What 98 studies, official data and news reports on the 2026 harvest tell us about forecasts, heat, water and soil.",
    // Photo: Darla Hueske on Unsplash (Unsplash License), wheat harvest in
    // Richardton, North Dakota, USA. Not China, so never caption it as China.
    cover: {
      img: `${ISSUE_01}/cover-wheat-harvest.jpg`,
      credit: "Darla Hueske, Unsplash",
      url: "https://unsplash.com/photos/two-green-combines-in-a-large-wheat-field-fqoq39Jj5us",
    },
    sections: [
      {
        blocks: [
          "In late May 2026, heavy rain fell on wheat in Hubei and Henan just before harvest. Even so, China's national wheat output for the year came in 0.6% higher than in 2025. That is China's wheat in one line: a steady surface, with weak spots underneath.",
          "This letter looks at those weak spots. We read 98 studies on four themes (yield forecasting, heat and drought, water, and soil) and checked them against official data and news. If you farm, trade grain, lend or insure, set policy, or do research, this is a plain-language map of what is known, what is new, and what is still missing.",
        ],
      },
      {
        heading: "Short answer: China's wheat farming is not ready yet, but it is not hopeless",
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
          "We found no official Chinese projection of future wheat output.",
        ],
      },
      {
        heading: "What is still missing",
        blocks: [
          "These gaps are our own reading of the 98 studies. The first three are really one problem, and in our view the most important: **honest, tested yield forecasts for hard years.**",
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
        blocks: ["We screened 98 studies from their abstracts, in English only, and checked key figures against official data and news reports. Research findings link to their studies, and \"Today\" means studies from the last 12 months."],
      },
    ],
    relatedPapers: [],
    sources: [],
  },
  {
    id: "india-wheat-2026",
    number: 2,
    date: "2026-12-17",
    topic: "agriculture",
    authors: ["the Research Team"],
    title: "What AI gets right, and wrong, about India's wheat: can it see a bad year coming?",
    summary:
      "What 164 studies and the 2026 harvest tell us about wheat in India, and how the AI models built to forecast it actually work.",
    // Photo: Anurag Gautam on Unsplash (Unsplash License), wheat harvest near
    // Kota, Rajasthan, India.
    cover: {
      img: `${ISSUE_02}/cover-kota-harvest.jpg`,
      position: "center 40%",
      credit: "Anurag Gautam, Unsplash",
      url: "https://unsplash.com/photos/a-woman-in-a-red-bandana-is-harvesting-wheat-wE3JiWG54G0",
    },
    sections: [
      {
        "blocks": [
          "In 2026 India harvested a record 122 million tonnes of wheat, but nobody agreed on that number until November.",
          "The first guess came in late March, when flour millers expected 113.5-114 million tonnes ([Business Standard/Reuters, 27 Mar 2026](https://www.business-standard.com/economy/news/india-s-wheat-harvest-expected-to-rise-in-2026-but-below-estimates-126032700440_1.html)). They were cautious because rain and hail had just hit the crop before harvest. By mid-year the government's estimate had risen to 120.2 million tonnes ([USDA GAIN IN2026-0034](https://www.fas.usda.gov/data/gain-report/2026/06/Grain%20and%20Feed%20Update_New%20Delhi_India_IN2026-0034.pdf)), and in November the final figure settled at 122.06 million tonnes, 3.5% more than the year before ([PIB, 26 Nov 2026](https://pib.gov.in/PressReleasePage.aspx?PRID=2342093); [USDA, Dec 2026](https://apps.fas.usda.gov/psdonline/circulars/production.pdf)). From first guess to final count, the number moved by about 7%.",
          "Why did the number change so much? It is because of how India measures its wheat. Government staff go to a few sample fields, cut the wheat by hand and weigh it. From these samples they work out the harvest for each district. This takes months, and it only gives one number per district. The AI models in this issue learn from these same slow, rough numbers.",
          "Counting is not the only strain on the system. India will need about 30% more wheat by 2050, and most of that extra grain will have to come from the east, from Bihar and eastern Uttar Pradesh ([Nature Food 2022](https://doi.org/10.1038/s43016-022-00549-0)). It cannot easily come from Punjab and Haryana, the states that grow most of India's wheat today. Their farms already get within 25-30% of what the land can give ([European J. Agronomy 2025](https://doi.org/10.1016/j.eja.2024.127492)), so there is little room left to grow. They are also running out of water. Punjab's farmers pump about 165-170% of what rain and rivers put back each year ([Sustainability 2023](https://doi.org/10.3390/su152215777)), and across north India this overdraft added up to about 300 km³ of lost groundwater from 2002 to 2022 ([PNAS Nexus 2024](https://doi.org/10.1093/pnasnexus/pgae378)). Most of that water goes to flooded rice in summer, which is followed by wheat in the same field each winter. Farmers keep to this pair because a guaranteed government price makes it the safe choice ([Nature Communications 2024](https://doi.org/10.1038/s41467-024-52858-6)).",
          {
            "type": "figure",
            "src": `${ISSUE_02}/fig1-water-waffle.png`,
            "width": 1600,
            "height": 1117,
            "alt": "Waffle chart. Left: 100 blue squares for the water that rain and rivers put back in Punjab each year. Right: the same 100 blue squares plus about 67 red squares for the extra water pumped out."
          },
          {
            "type": "note",
            "text": "Figure 1: Punjab's water, square by square. Each square is 1% of what rain and rivers put back each year. Farmers pump out about two-thirds more."
          },
          "The rice-wheat pair also sets up the second threat, which is heat. Wheat fills its grain in February and March, and at that stage each extra 1 °C cuts yield by about 2.3% in the northern plains ([TAC 2022](https://doi.org/10.1007/s00704-022-04218-x)). In March 2022 an early heatwave did exactly that and cut national output by about 4.5% ([ERL 2023](https://doi.org/10.1088/1748-9326/acf871)). The best defence is to sow early, so that the grain fills before the heat arrives. A review of 57 studies found that early sowing raised yield by 16%, more than heat-tolerant varieties did ([Frontiers in Agronomy 2025](https://doi.org/10.3389/fagro.2025.1670235)). Sowing early is hard, though, because farmers must first wait for the rice harvest to finish, and the wait is costly. In the eastern Tarai, wheat sown 45 days late lost 51% of its yield ([JAS 2026](https://doi.org/10.1017/s0021859626100513)).",
          "Indian wheat, then, is a story of timing, water and heat, and the question for this issue follows from it: can AI see a bad year coming before the harvest does?",
          "Researchers have been trying, mostly because the data became free. Sentinel-2 and Landsat satellites now photograph every field every few days, and ERA5 weather records cover every district back decades. With that much free data, AI studies multiplied: of the 164 studies we read from 2022 to 2026, 36 use AI or machine learning. From these we picked the ones that teach the most, and for each we explain what the model is, how it works, and what it got right and wrong.",
          "What we found can be said in four lines. The most complex model only ties the guess \"same as last year\". Simple tree models often beat deep networks. Almost no model says how sure it is. And none of them uses a direct measure of the March heat that decides the harvest. Each of these gaps points to research worth doing next."
        ]
      },
      {
        "heading": "How to read this issue",
        "blocks": [
          "Each story has the same six parts. **What's new** gives the finding, and **How it works** explains the model behind it in plain words. **Results** gives the numbers, and **Behind the news** puts them in context. **Why it matters** says who should care, and **We're thinking** closes with our own view.",
          "Technical words are explained where they first appear, and the model cheat sheet near the end collects them all. How we chose and read the studies is at the very end."
        ]
      },
      {
        "heading": "1. A deep network ties \"same as last year\"",
        "blocks": [
          "**The biggest AI forecast of Indian wheat yields scores well, but a forecast that just copies last year's yield scores almost the same.**",
          "**What's new:** A 2026 study trained a hybrid deep-learning model on 275 districts in seven states for 2001-2023 ([Scientific Reports 2026](https://doi.org/10.1038/s41598-026-56576-5)). Those districts grow about 95% of India's wheat, which makes this the largest test we found. The authors fed the model soil, weather and satellite data and compared it against eight other kinds of models.",
          "**How it works:** The model stacks three kinds of neural network layers, and each one hands its result to the next.",
          {
            "type": "list",
            "items": [
              "**CNN (convolutional neural network).** The first layer slides a small window along the season's data and learns short local patterns, such as \"three hot days in a row\". In doing so it turns a long list of raw numbers into a shorter list of useful features.",
              "**BiLSTM (bidirectional long short-term memory).** Those features then pass to an LSTM, which reads them step by step through the season and keeps a running memory of what has mattered so far. Because it is bidirectional, it reads the season both forwards and backwards, so each week is judged in the light of what came before and after it.",
              "**Attention.** Not every week matters equally, so the attention layer gives each week a weight and lets the model focus on the weeks that count most for the final yield. As a side effect, those weights give a rough clue to what the model is looking at."
            ]
          },
          "All of this ends in a single number, the expected yield for one district in one year. To see which inputs pushed that number up or down, the authors used **SHAP**, a method that splits each prediction into the share added by each input.",
          "**Results:** On the test data the model reached an R² of 0.80, which means it explains 80% of the ups and downs in yield. Its average error (MAE, mean absolute error) was 273 kg per hectare on yields of about 3,600, and that error was 44% lower than a random forest's. The trouble came when the authors compared it with a **persistence forecast**, which simply says \"this year will equal last year\". That forecast had an average error of 275 kg, so on average the two are tied. The deep model only pulled ahead in unusual years: in dry 2023, its error was 7% lower than persistence. SHAP also showed where its edge came from, namely signals from February and March, the grain-filling months.",
          {
            "type": "figure",
            "src": `${ISSUE_02}/fig2-seesaw.png`,
            "width": 1600,
            "height": 824,
            "alt": "Seesaw. On the left, a large block for the deep network (CNN and BiLSTM, soil, weather and satellite data, 275 districts over 23 years, error 273 kg per hectare). On the right, a small block for \"same as last year\" (error 275 kg). The beam is level."
          },
          {
            "type": "note",
            "text": "Figure 2: Big model, small rule, same weight. On average the deep network's error equals that of simply repeating last year's yield."
          },
          "**Behind the news:** Persistence does so well because district yields change slowly. Seed, irrigation and farming habits in a district stay much the same from one year to the next, so last year's yield already holds most of the answer. An Uttar Pradesh study points the same way, since its most important input turned out to be last year's yield ([Zenodo preprint 2026](https://doi.org/10.5281/zenodo.20780885)). Yet few papers in our set report a persistence baseline at all, so many other high scores may be hiding the same tie.",
          "**Why it matters:** A forecast is only worth paying for if it beats the cheap option. Food agencies already know last year's number. What they lack is warning in odd years such as 2022 or 2026, and that is exactly where the deep model showed its small edge.",
          "**We're thinking:** If every yield paper reported \"same as last year\" next to its own score, the real question would become clear. That question is not \"how high is R²?\" but \"how much better is the model in bad years?\""
        ]
      },
      {
        "heading": "2. Simple trees beat deep networks on small data",
        "blocks": [
          "**If deep learning only ties persistence, it is fair to ask whether it beats simpler machine learning. In several Indian studies it did not.**",
          "**What's new:** The clearest case comes from Patiala, Punjab, where a study mapped wheat fields from Sentinel-2 images. There XGBoost reached 78.8% accuracy, while three deep models (1D-CNN, LSTM and CNN-LSTM) reached only 64-66% ([arXiv preprint 2026](https://doi.org/10.48550/arxiv.2609.36975)). The same pattern held for yield forecasts in Rajasthan, where a support vector model beat an LSTM ([J. Agrometeorology 2025](https://doi.org/10.54386/jam.v27i1.2807)), and on the CY-Bench benchmark for Indian wheat, where boosting methods also worked best ([IJ-AI 2026](https://doi.org/10.11591/ijai.v15.i4.pp3411-3420)).",
          "**How it works:** The winning methods all build on one simple idea, the decision tree, so we start there. These are general descriptions of each method.",
          {
            "type": "list",
            "items": [
              "**Decision tree.** A tree asks a series of yes/no questions about the inputs, such as \"Was March hotter than 32 °C?\" and then \"Was the crop sown before 15 November?\". Each path through the questions ends in a predicted yield. A single tree is easy to read, but its guesses are rough.",
              "**Random forest.** To smooth out those rough guesses, a random forest trains hundreds of trees, each on a random sample of the rows and a random subset of the inputs, and then averages their answers. Because each tree makes different mistakes, the mistakes partly cancel and the average is steadier than any single tree.",
              "**Gradient boosting (XGBoost, CatBoost, LightGBM).** Boosting also uses many trees, but it builds them one after another instead of side by side. Each new tree is trained on the errors the earlier trees left behind, so the model improves step by step. XGBoost adds rules that stop this process from chasing noise, which is why it is often the strongest method on tables of numbers.",
              "**Support vector regression (SVR).** SVR takes a different route. It fits a smooth line or curve through the data and ignores small errors that fall inside a set margin. Because it fits few settings, it works well when examples are scarce."
            ]
          },
          "**Results:** In every head-to-head test we found but one, a simpler model (boosted trees or SVR) matched or beat the deep model. The 275-district study in story 1 is the exception, and it also had the largest data set, which is a clue to what is going on.",
          "**Behind the news:** That clue is data size. Official yields exist only per district per year, so even all of India over 20 years gives just a few thousand examples. A deep network has thousands to millions of settings to learn, and it needs far more examples than that to learn them well, whereas trees can make do with fewer. The Patiala study adds a second problem on top of the first: its satellite maps of wheat area did not match official records. When the labels a model learns from are wrong, a flexible model learns those errors too.",
          "**Why it matters:** For a student with a laptop and a small data set, this makes XGBoost the right first model. It is fast, needs little tuning and is hard to beat.",
          "**We're thinking:** \"Deep learning\" in a paper's title is therefore no sign of a better forecast. A safer order is to start with trees and only then ask what a deep model adds."
        ]
      },
      {
        "heading": "3. When data is scarce, physics helps",
        "blocks": [
          "**If small data holds machine learning back, one way out is to give the model knowledge that does not come from data: the physics of how a plant grows.**",
          "**What's new:** Two studies took this route from opposite ends. In the Indo-Gangetic Plain, a model built on how leaves turn light into sugar beat both a neural network and a random forest at estimating wheat yield ([ERL 2024](https://doi.org/10.1088/1748-9326/ad3142)). The second study went the other way: it trained random forest and XGBoost to copy a crop model for irrigation planning, and the copies still worked in a district they had never seen ([AWM 2026](https://doi.org/10.1016/j.agwat.2026.110820)).",
          "**How it works:** The first study rests on a signal satellites can see, and the second on a program that simulates a plant.",
          {
            "type": "list",
            "items": [
              "**Solar-induced fluorescence (SIF).** When a leaf captures sunlight for photosynthesis, it gives off a faint glow, and satellites can measure it. The harder the plant is working, the more it glows, so SIF tracks growth directly rather than just greenness.",
              "**Mechanistic model.** The ERL 2024 model uses that signal in a different way from machine learning. Instead of learning patterns from past yields, it runs equations for how light becomes plant matter and feeds SIF into them. Since the physics is already built in, the model needs little ground data to work.",
              "**Crop model.** The second study starts from AquaCrop, a program that simulates a wheat plant day by day from weather, soil and irrigation. AquaCrop is accurate, but it is slow when you need to run it thousands of times.",
              "**Surrogate model.** That slowness is what the surrogate fixes. The researchers ran the crop model many times with different inputs and then trained a fast ML model, here random forest or XGBoost, to copy its outputs. The copy gives nearly the same answer in a fraction of the time, so planners can test many irrigation plans quickly."
            ]
          },
          "**Results:** In the Indo-Gangetic Plain, where ground data are scarce, the mechanistic model clearly beat the ML models, while in the US Corn Belt, where ground data are rich, the gap was smaller. The irrigation surrogates scored R² above 0.90 on test data and held up in Sangrur, a district left out of training.",
          "**Behind the news:** The surrogate study ties back to the water problem from the opening. With Punjab pumping more groundwater than comes back, surrogates make it cheap to ask, district by district, \"how much water can we cut before yield falls?\". There is a limit, though: a surrogate copies the crop model, not real fields, so it can only be as good as the crop model behind it.",
          "**Why it matters:** India has plenty of free satellite data and very little ground data. That mix is exactly the setting where physics plus ML beats ML alone.",
          "**We're thinking:** The surrogate study was also the only water study in our set that tested its model in a new place. That habit deserves to spread, and story 5 shows how rare it still is."
        ]
      },
      {
        "heading": "4. Only 2 of 37 forecasts say how sure they are",
        "blocks": [
          "**The models so far give one number per district. That number hides how wrong the forecast could be, and only two studies tried to show it.**",
          "**What's new:** Of the 37 forecasting studies we read, just two give any error range. The first is a preprint that paired a transformer with conformal prediction across 10 states, three crops and 7,182 farm-years ([Zenodo preprint 2026](https://doi.org/10.5281/zenodo.19429121)). The second forecast district yields before planting, from drought indices and long-range weather forecasts, and scored itself on how well it caught very bad years ([Earth's Future 2026](https://doi.org/10.1029/2025ef007128)).",
          {
            "type": "figure",
            "src": `${ISSUE_02}/fig3-weakest-link.png`,
            "width": 1600,
            "height": 620,
            "alt": "A chain of six links: free data, model, beats \"last year\", gives a range, tested in a new place, checked in a bad year. The \"gives a range\" link is red and broken, labelled \"only 2 of 37 forecasts\"."
          },
          {
            "type": "note",
            "text": "Figure 3: The weakest link. A forecast is only as useful as its weakest step, and for Indian wheat that step is the range."
          },
          "**How it works:** Three ideas are involved: a model, a way to add a range to it, and a way to score that range.",
          {
            "type": "list",
            "items": [
              "**Transformer.** This is the same family of model behind large language models. Where the BiLSTM in story 1 reads the season step by step, a transformer looks at all time steps at once and uses attention to decide which ones relate to each other. The preprint fed it ERA5 weather plus MODIS and Sentinel-2 images."
            ]
          },
          "**Conformal prediction.** On its own, the transformer still gives one number. Conformal prediction turns that number into a range, and in its basic form it takes four steps:",
          {
            "type": "list",
            "ordered": true,
            "items": [
              "Train the model on one part of the data.",
              "Run it on a second part it has not seen, and record how far off each forecast was.",
              "Find the error size that covers 95% of those cases.",
              "For each new forecast, add and subtract that error size."
            ]
          },
          "The result is a range such as \"3.2 to 3.8 tonnes per hectare\". As long as new years behave like past ones, the true yield should land inside that range 95% of the time. Nothing in these steps depends on the model, so the same method works just as well around XGBoost.",
          {
            "type": "list",
            "items": [
              "**CRPS (continuous ranked probability score).** Once a forecast gives a spread instead of one number, it needs a score that judges the spread too. CRPS does this by rewarding forecasts that are both close to the truth and honest about their uncertainty."
            ]
          },
          "**Results:** The transformer's 95% ranges contained the true yield 94% of the time, close to the target, and it reached R² 0.87. Two caveats apply: wheat was not reported separately, and the work is a preprint. The seasonal study, which used random forest, XGBoost and neural networks, kept more than 80% of wheat districts within 20% of their expected yield. More importantly for users, its warnings of very low yields (the worst 10% of years) proved reliable.",
          "**Behind the news:** We found the same gap for China in Issue 1, which suggests it is a habit of crop-yield AI in general rather than of one country. The reason is simple: papers compete on R² and average error, and adding a range improves neither score.",
          "**Why it matters:** Users feel this gap more than researchers do. A food agency deciding how much grain to store, or an insurer under India's crop insurance scheme, needs to know when a forecast might be badly wrong. \"120 million tonnes, give or take 2\" and \"120, give or take 10\" lead to very different decisions.",
          "**We're thinking:** The real test is whether the ranges still hold in bad years like 2022. Conformal ranges assume the future looks like the past, and a heatwave year, by definition, does not. Nobody has checked this for Indian wheat yet."
        ]
      },
      {
        "heading": "5. Models struggle in places they have never seen",
        "blocks": [
          "**An honest range helps, but only if the model works where it is used. Most yield models are trained and tested in the same districts, and the one study that held out whole states got mixed results.**",
          "**What's new:** That study, a preprint covering 17 states and 3,479 district-years, trained models on some states and tested each on a state it had left out ([Zenodo preprint 2026](https://doi.org/10.5281/zenodo.23864187)). It compared ridge regression, random forest, XGBoost and CatBoost, each with and without NASA POWER weather data.",
          "**How it works:** The trees were covered in story 2, so the new pieces here are a simpler model and a stricter test.",
          {
            "type": "list",
            "items": [
              "**Ridge regression.** Ridge is a straight-line model, in which yield is a weighted sum of the inputs. It adds a penalty that keeps the weights small, so the model cannot lean too hard on any one input, which keeps it simple and stable.",
              "**Leave-one-state-out testing.** The stricter test trains on all states but one, tests on the one left out, and repeats this for every state. It shows whether a model learned something general about wheat or only the habits of the places it saw.",
              "**Why the usual test can mislead.** Most papers instead split their data at random. That puts the same districts, often from neighbouring years, in both the training and the test set, so a model can score well just by remembering each district's typical yield. This is a form of **data leakage**, and it makes the test easier than real use."
            ]
          },
          {
            "type": "figure",
            "src": `${ISSUE_02}/fig4-loso.png`,
            "width": 1600,
            "height": 748,
            "alt": "Two panels. Left, random split: test years are scattered among training years from the same states. Right, leave one state out: one whole state is held back and the model is tested on it after training on the other 16."
          },
          {
            "type": "note",
            "text": "Figure 4: Random split vs leave one state out. The second test asks the question users care about: does the model work somewhere new?"
          },
          "**Results:** Under the stricter test, adding weather helped the simple ridge model (R² 0.73) but made the tree models worse, and results varied a lot from state to state. Tests like this are rare: only two studies in our whole set tried a model in places it had never seen, and the other was the irrigation surrogate in story 3.",
          "**Behind the news:** This matters most for the east. The opening noted that most of the extra wheat India needs will have to come from Bihar and eastern Uttar Pradesh, where data are thin. A model trained in Punjab and then used in Bihar is exactly the case this test checks.",
          "**Why it matters:** If a model only works where it was trained, it cannot help the regions that need it most.",
          "**We're thinking:** That weather data hurt the tree models is a warning sign. It suggests the trees found shortcuts in the training states that did not carry over to new ones, and that simpler models may travel better."
        ]
      },
      {
        "heading": "6. When a high score hides a bad model",
        "blocks": [
          "**Even inside the places it was trained on, a model can score near-perfectly and still be wrong in ways the score does not show.**",
          "**What's new:** Two studies caught this happening. In a Haryana district, a random forest scored R² 0.99 on yield but drew village yield maps that did not look real ([PLoS ONE 2026](https://doi.org/10.1371/journal.pone.0344081)). In the second study, boosted trees forecast yields better than simple statistics but showed a much smaller loss from climate ([ERL 2023](https://doi.org/10.1088/1748-9326/acb164)).",
          "**How it works:** Each failure has its own cause, and the Haryana study also found a fix.",
          {
            "type": "list",
            "items": [
              "**Overfitting.** The Haryana problem is overfitting. A flexible model can fit its training data almost perfectly, noise included, so its score looks great even though it has learned the quirks of the data rather than the crop. That is why an R² of 0.99 on crop yields is a warning, not a win.",
              "**Residual kriging.** To fix its maps, the Haryana study added geostatistics in two steps. First, a model predicts yield from soil, weather and Sentinel-1 and -2 radar and optical images. Then kriging studies where that model was wrong. Because nearby villages tend to share similar errors, kriging can spread the known errors across the map and correct the predictions around them.",
              "**Trend confusion.** The second study's problem is different. Indian yields rise over time thanks to better seeds and farming, and the weather changes over time too. A flexible model can mix the two up and credit part of the climate effect to the time trend, which gives a good forecast with the wrong story about why."
            ]
          },
          "**Results:** With kriging added, the Haryana map error fell by 35-45%, and the maps then matched village yields. In the ERL 2023 study, the trees predicted better than linear regression but gave a much smaller climate loss, probably because of this trend confusion.",
          "**Behind the news:** The same risk applies to studies that use ML to explain climate effects. One such study, across India, found that heat losses differ a lot by region, about 6% per °C in cool semi-arid areas against about 1% in the humid plains ([Ecological Indicators 2026](https://doi.org/10.1016/j.ecolind.2026.115389)). Explanations like these can only be as trustworthy as the model behind them, and this one rests on just 11 years of data.",
          "**Why it matters:** Planners use these models to ask \"what if it gets 1 °C hotter?\". A model that predicts well but understates climate damage gives the wrong answer to exactly that question.",
          "**We're thinking:** So check the map, not just the score. If the output does not look like real fields, the score is misleading you."
        ]
      },
      {
        "heading": "7. Eyes in the sky: AI that watches the crop",
        "blocks": [
          "**After six stories of forecasts that struggle, here is where AI does well: watching what is happening in the field now, rather than guessing the harvest months ahead.**",
          "**What's new:** Several studies used satellites to track the crop directly, and the results are strong:",
          {
            "type": "list",
            "items": [
              "Sentinel-2 dated wheat growth stages to within 2.4-4.2 days of ground cameras ([Ecological Informatics 2026](https://doi.org/10.1016/j.ecoinf.2026.103821)).",
              "Building on the same kind of images, sowing dates were mapped with no ground data at all ([RSASE 2025](https://doi.org/10.1016/j.rsase.2025.101660)).",
              "Changes between images revealed zero-till fields, sown straight into rice stubble, across Punjab with 81% accuracy ([JAG 2024](https://doi.org/10.1016/j.jag.2024.103779)).",
              "After storms in Ludhiana, flattened wheat was mapped with 89% accuracy ([Scientific Reports 2025](https://doi.org/10.1038/s41598-025-09109-5))."
            ]
          },
          "**How it works:** Nearly all of these start from one measurement, a vegetation index, and build on it.",
          {
            "type": "list",
            "items": [
              "**Vegetation index.** Healthy leaves reflect a lot of near-infrared light and little red light. An index such as NDVI combines the two into one number for \"how green is this pixel\". Tracked through a season, that number rises as the crop grows and falls as it ripens.",
              "**Phenology and sowing date.** The shape of that seasonal curve marks the crop's growth stages. Its first rise marks emergence, which comes soon after sowing, so finding where the curve starts to climb gives the sowing date field by field. Ground cameras (PhenoCams) supply the true dates to check against.",
              "**Change detection.** Zero-till needs a comparison rather than a curve. Images from before and after sowing are set side by side, because a field cleared by burning looks different from one sown into standing stubble.",
              "**Classification.** Flattened wheat is found by teaching a model what it looks like. Here a random forest learned from eight spectral indices which pixels were lodged, and two of those indices (SSI and GDVI) did most of the work."
            ]
          },
          {
            "type": "figure",
            "src": `${ISSUE_02}/fig5-magnifier.png`,
            "width": 1600,
            "height": 1062,
            "alt": "Left: a district drawn as one green square labelled \"3.6 t/ha, district average\". Right: a magnifying glass over the same district shows a grid of fields in different colours: green for sown on time, orange for sown late, red for lodged or stressed."
          },
          {
            "type": "note",
            "text": "Figure 5: One district number vs every field. The official count gives one average, months later; Sentinel-2 sees every 10 m every few days. Field colours are illustrative."
          },
          "**Results:** Mapping accuracy ranged from 81% to 89%, and growth dates came within days of the ground truth. The same field-level view also helps management: in Bihar, data-driven nitrogen rules for 8,705 fields cut fertilizer by 9% and nitrous oxide emissions by 16% with no loss of yield, in a simulation ([ERFS 2025](https://doi.org/10.1088/2976-601x/ae1839)).",
          "**Behind the news:** These results connect back to the opening, which showed that sowing date decides how much heat a crop meets. Satellites can now see sowing date, yet nobody has joined the two. There is still no sowing map for a whole state, and no forecast uses sowing date as an input.",
          "**Why it matters:** These tools answer \"what is happening in this field?\" well, and that answer is the input a forecast needs.",
          "**We're thinking:** The next good forecast may therefore come from better inputs rather than a bigger model. A sowing-date map combined with February-March heat could show which fields are at risk weeks before harvest."
        ]
      },
      {
        "heading": "8. Farmers' phone calls as data",
        "blocks": [
          "**Satellites are not the only new source of data. One study turned 1.8 million farmer phone calls into a yield forecast.**",
          "**What's new:** The study linked 1.8 million queries to India's Kisan Call Centre, a free helpline for farmers, with district wheat yields ([Scientific Reports 2025](https://doi.org/10.1038/s41598-025-19133-0)).",
          "**How it works:** The idea is that farmers call when something goes wrong, such as pests, disease or bad weather, so more calls about a problem in a district may signal a worse harvest there. The study sorted the calls by topic and counted them per hectare of crop, then tested six deep-learning models on those counts. The best was a **1D-CNN**, which uses the same sliding-window idea as the CNN in story 1 but runs it along a single row of numbers.",
          "**Results:** Even the best model had an error (RMSE) of 0.76 tonnes per hectare, about 20% of the average yield. That is far larger than the errors of the satellite and weather models above.",
          "**Behind the news:** The appeal is the data itself. Call records are free, cover all of India and arrive in real time, three things official yields cannot offer.",
          "**Why it matters:** Farmers' own words reach the helpline weeks before any crop-cutting result reaches a report. Even a noisy signal that early can tell an agency where to look first.",
          "**We're thinking:** With an error that large, call data cannot forecast yields on its own. As an extra input next to weather and satellite data, though, it may help, especially for pests and disease, which satellites only see late."
        ]
      },
      {
        "heading": "What the models leave out",
        "blocks": [
          "Looking back across the eight stories, the same four things are missing from almost every model.",
          {
            "type": "list",
            "items": [
              "**Heat.** The first gap is the one this issue started with. Some models take general weather data, but no forecast we found uses a direct heat signal, such as the number of very hot days during grain filling, even though the worst March heat can be seen days ahead, since it follows breaks in Western Disturbances, the winter storms from the west ([GRL 2026](https://doi.org/10.1029/2026gl121896)).",
              "**Ozone.** Heat is not the only hidden loss. Ground-level ozone may cost 14% ([PNAS 2023](https://doi.org/10.1073/pnas.2207081120)) to 25-35% ([ESPI 2026](https://doi.org/10.1039/d5em00850f)) of the yield wheat would give in clean air, yet no forecast includes it.",
              "**Quality.** Models also predict only how much grain there will be, never how good it will be. Yet it was quality, not quantity, that cut state buying by 69% in April 2026 ([Business Standard, Apr 2026](https://www.business-standard.com/industry/agriculture/govt-s-wheat-procurement-falls-69-due-to-quality-issues-in-punjab-haryana-126041501298_1.html)).",
              "**Groundwater.** Finally, no long-term yield projection includes falling water tables. They all assume the water under Punjab will still be there."
            ]
          }
        ]
      },
      {
        "heading": "Model cheat sheet",
        "blocks": [
          "The table below collects every model from the stories in one place, ordered from simplest to most complex.",
          {
            "type": "table",
            "head": [
              "Model",
              "One-line idea",
              "Good for",
              "Watch out for"
            ],
            "rows": [
              [
                "Persistence",
                "This year = last year",
                "The baseline every model must beat",
                "Misses odd years"
              ],
              [
                "Ridge regression",
                "Weighted sum of inputs, weights kept small",
                "Small data, new places",
                "Misses curved effects"
              ],
              [
                "Random forest",
                "Average of many random trees",
                "Tables of data, mapping",
                "Can overfit; can mix trend and climate"
              ],
              [
                "XGBoost",
                "Trees built one by one to fix earlier errors",
                "Tables of data, often the best",
                "Same as random forest"
              ],
              [
                "SVR",
                "Smooth curve that ignores small errors",
                "Very small data",
                "Slow on large data"
              ],
              [
                "CNN / 1D-CNN",
                "Sliding window finds local patterns",
                "Images, time series",
                "Needs lots of data"
              ],
              [
                "LSTM / BiLSTM",
                "Reads a season step by step with memory",
                "Weather sequences",
                "Needs lots of data"
              ],
              [
                "Attention / Transformer",
                "Weighs which time steps matter",
                "Long sequences, many inputs",
                "Needs lots of data"
              ],
              [
                "Crop model + surrogate",
                "Physics of plant growth, copied by fast ML",
                "Scarce ground data, what-if planning",
                "Only as good as the crop model"
              ],
              [
                "Conformal prediction",
                "Turns any forecast into a range",
                "Honest uncertainty",
                "Assumes future years look like past ones"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Your turn: open questions",
        "blocks": [
          "Each gap above turns into a question, and each question can be tried with free data.",
          {
            "type": "list",
            "items": [
              "**Do error ranges hold in bad years?** Story 4 showed that ranges are rare and untested in bad years. *Try:* wrap XGBoost in conformal prediction on CY-Bench India, and check the ranges on 2022.",
              "**Does the model work in a new state?** Story 5 showed how rarely this is tested. *Try:* leave one state out, and compare the model with \"same as last year\".",
              "**Does heat improve the forecast?** Stories 1 and 7 suggest it should, since the deep model's edge came from February and March. *Try:* add February-March heat from ERA5, and test on the 2022 and 2026 seasons.",
              "**Can we map sowing date for a whole state?** Story 7 showed satellites can see it, and the opening showed it decides how much heat each field meets.",
              "**Can we get yields below district level, with ranges?** Stories 2 and 6 showed how coarse and noisy the labels are. *Try:* combine satellite estimates with open field data, such as the new eastern India dataset of 1,810 farmer fields over 6 years ([ERFS 2026](https://doi.org/10.1088/2976-601x/ae4519))."
            ],
            "ordered": true
          },
          "Questions 1 to 3 echo the gaps we found for China in Issue 1 (no error ranges, no tests in new places, weak results in bad years), which again points to a weakness of crop-yield AI in general. Question 4 is new, and it feeds straight into question 3: once we know when each field was sown, we know how much heat it will meet. That is the question we plan to work on next.",
          "**Free data to start with:** Sentinel-2 and Landsat images (Copernicus, USGS, Google Earth Engine), ERA5 and NASA POWER weather, the CY-Bench benchmark, and the eastern India field dataset above.",
          {
            "type": "figure",
            "src": `${ISSUE_02}/fig6-forecast-to-build.png`,
            "width": 1600,
            "height": 920,
            "alt": "Flow diagram in two rows. Row 1: Sentinel-2 images give a sowing date for every field (story 7), combined with February-March heat from ERA5 and western-disturbance warnings, fed to XGBoost and compared with \"last year\" (story 2). Row 2: a conformal range (story 4), tested by leaving one state out (story 5) and replaying 2022, ending in a field risk map weeks before harvest."
          },
          {
            "type": "note",
            "text": "Figure 6: The forecast nobody has built yet. Every piece comes from a story in this issue, and all of it runs on free data."
          }
        ]
      },
      {
        "heading": "What we are watching",
        "blocks": [
          {
            "type": "list",
            "items": [
              "The final 2026-27 sowing figures, now that winter sowing is over. A late-sown crop would face more heat in March.",
              "February and March 2027 weather, for early heat and for rain at harvest.",
              "The final 2026 procurement figure from the Food Corporation of India, to see how much the March rain really cost.",
              "New Indian wheat results on CY-Bench."
            ]
          },
          "*Next issue: date to be confirmed.*"
        ]
      },
      {
        "heading": "Words used in this issue",
        "blocks": [
          {
            "type": "list",
            "items": [
              "**District:** the unit India reports crop yields in.",
              "**Grain filling:** the weeks in February and March when the wheat grain fills. Heat at this stage does the most damage.",
              "**Rice-wheat system:** rice grown in summer, then wheat in the same field in winter.",
              "**Western Disturbances:** winter storms that reach north India from the west, bringing rain and keeping March cool.",
              "**R²:** the share of the ups and downs in yield that a model explains, from 0 to 1.",
              "**MAE, RMSE:** two ways to average a model's errors. Lower is better.",
              "**t/ha, kg/ha:** tonnes or kilograms of grain per hectare.",
              "**Error range:** the low-to-high band around a forecast, such as \"3.2 to 3.8 t/ha\".",
              "**Preprint:** a study posted online before peer review."
            ]
          }
        ]
      },
      {
        "heading": "How we made this issue",
        "blocks": [
          "We screened 164 studies from 2022 to 2026 from their abstracts, in English only, and checked key figures against official data and news reports. Of the 164, 36 use AI or machine learning. Preprints are marked. \"How it works\" sections describe each type of model in general; what a specific paper did comes from its abstract.",
          {
            "type": "note",
            "text": "Cover: wheat harvest near Kota, Rajasthan. Photo: [Anurag Gautam on Unsplash](https://unsplash.com/photos/a-woman-in-a-red-bandana-is-harvesting-wheat-wE3JiWG54G0)."
          }
        ]
      }
    ],
    relatedPapers: [],
    sources: [],
  },
];
