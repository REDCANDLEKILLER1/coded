// BG123 knowledge base, entity & sentiment lexicons
// Extracted verbatim from the original CODED single-file app.
import { BG_KB_MORE } from "./knowledge.more.js";
import { BG_KB_TALK } from "./knowledge.talk.js";

export const PEOPLE = [
    { re: /\bdavid schwartz\b|\bjoel ?katz\b|\bschwartz\b/i, name: "David Schwartz", note: "JoelKatz — the architect of the Ledger itself" },
    { re: /\bbrad garlinghouse\b|\bgarlinghouse\b/i, name: "Brad Garlinghouse", note: "the CEO who would not stop saying “utility”" },
    { re: /\bchris larsen\b/i, name: "Chris Larsen", note: "the co-founder" },
    { re: /\barthur britto\b/i, name: "Arthur Britto", note: "the co-creator who vanished into the genesis block" },
    { re: /\bjed mccaleb\b/i, name: "Jed McCaleb", note: "the co-founder who sold, and sold, and sold" },
    { re: /\bstuart alderoty\b|\balderoty\b/i, name: "Stuart Alderoty", note: "Ripple's lawyer, undefeated lately" },
    { re: /\bbearable ?guy ?(?:123)?\b/i, name: "BearableGuy123", note: "the prophet who drew the puzzle back in 2017" },
    { re: /\bgary gensler\b|\bgensler\b/i, name: "Gensler", note: "the antagonist of the four-year saga", villain: true },
    { re: /\bjudge torres\b|\btorres\b/i, name: "Judge Torres", note: "the one who wrote the sentence the space memorized" },
    { re: /\bsbf\b|\bbankman\b|\bftx\b/i, name: "SBF", note: "the cautionary tale we keep on file", villain: true },
    { re: /\bripple\b/i, name: "Ripple", note: "the company everyone keeps confusing with the asset" },
    { re: /\bsatoshi(?: nakamoto)?\b/i, name: "Satoshi", note: "the ghost who started all of this" },
    { re: /\bvitalik\b|\bbuterin\b/i, name: "Vitalik", note: "the other founder, the one with the shirts" },
    { re: /\b(?:michael )?saylor\b/i, name: "Saylor", note: "the man who turned a company into a wallet" },
    { re: /\bchangpeng\b|\bbinance\b|\bcz\b/i, name: "CZ", note: "ran the biggest exchange, for a while" },
    { re: /\bhoskinson\b|\bcardano\b/i, name: "Hoskinson", note: "the one who keeps mentioning peer review" },
    { re: /\belon\b|\bmusk\b/i, name: "Elon", note: "who moves markets with a single post" },
    { re: /\bbrian armstrong\b|\bcoinbase\b/i, name: "Coinbase", note: "the exchange that also had its day in court" },
    { re: /\bjustin sun\b|\btron\b/i, name: "Justin Sun", note: "somehow always near the action" },
    { re: /\bdo kwon\b|\bluna\b|\bterra(?:usd)?\b/i, name: "Do Kwon", note: "the other cautionary tale", villain: true },
    { re: /\btaylor swift\b/i, name: "Taylor Swift", note: "she has an era for exactly this" }
  ];

export const GLOSSARY = [
    { re: /\bzerp(?:s|ening|ed)?\b/i, g: "“zerp,” the holder's word for XRP" },
    { re: /\bxrp\b/i, g: "XRP itself" },
    { re: /\bhodl\b|\bhodling\b/i, g: "the ancient art of the HODL" },
    { re: /\bdiamond hands?\b/i, g: "diamond hands" },
    { re: /\bpaper hands?\b/i, g: "paper hands (we don't judge… much)" },
    { re: /\bescrow\b/i, g: "the escrow — 55B locked, 1B freed a month" },
    { re: /\bxrpl\b/i, g: "the XRP Ledger" },
    { re: /\bvalidators?\b/i, g: "the validators reaching consensus every 3–5 seconds" },
    { re: /\bconsensus\b/i, g: "consensus, reached without mining" },
    { re: /\bdrops?\b/i, g: "drops — a millionth of an XRP" },
    { re: /\bhooks?\b/i, g: "Hooks, the smart-contract layer" },
    { re: /\bgm\b/i, g: "the sacred morning greeting, gm" },
    { re: /\bgn\b/i, g: "gn — even the goodnights are bullish" },
    { re: /\bfrens?\b/i, g: "frens" },
    { re: /\bwen\b/i, g: "the eternal “wen”" },
    { re: /\bser\b/i, g: "“ser,” the honorific" },
    { re: /\bfud\b/i, g: "FUD, which we discard on sight" },
    { re: /\bfomo\b/i, g: "FOMO, the oldest indicator" },
    { re: /\bmoon\b|\blambo\b/i, g: "the moon (and the lambo parked on it)" },
    { re: /\bbtfd\b|\bbuy the dip\b/i, g: "buying the dip" },
    { re: /\bath\b/i, g: "the all-time high" },
    { re: /\bwhale\b/i, g: "the whales" },
    { re: /\bbag(?:hold(?:er|ing)?|s)?\b/i, g: "the bags (heavy or otherwise)" },
    { re: /\brug(?: ?pull)?\b/i, g: "rugpulls, which the Ledger does not do" },
    { re: /\bshill(?:ing)?\b/i, g: "the shilling" },
    { re: /\b(?:odl|on.?demand liquidity)\b/i, g: "On-Demand Liquidity" },
    { re: /\bripplenet\b/i, g: "RippleNet" },
    { re: /\b(?:flare|spark)\b/i, g: "the Flare/Spark airdrop" },
    { re: /\b(?:iso ?20022|20022)\b/i, g: "ISO 20022, the standard" },
    { re: /\bswift\b/i, g: "SWIFT, the thing it replaces" },
    { re: /\bcbdc\b/i, g: "CBDCs, the rails-in-waiting" },
    { re: /\bqfs\b/i, g: "the QFS (which officially does not exist)" },
    { re: /\bdefi\b/i, g: "DeFi" },
    { re: /\bnft\b/i, g: "NFTs" },
    { re: /\bdao\b/i, g: "DAOs" },
    { re: /\bstablecoin\b|\busdc\b|\busdt\b|\brlusd\b/i, g: "stablecoins" },
    { re: /\bbitcoin\b|\bbtc\b/i, g: "Bitcoin, the elder" },
    { re: /\beth(?:ereum)?\b/i, g: "Ethereum" },
    { re: /\bwallet\b/i, g: "the wallet" },
    { re: /\bseed phrase\b|\bprivate key\b/i, g: "your seed phrase (never share it)" },
    { re: /\bcold storage\b|\bledger nano\b/i, g: "cold storage" },
    { re: /\bstak(?:e|ing)\b/i, g: "staking" },
    { re: /\bmining\b|\bminers?\b/i, g: "mining (which the Ledger skips)" },
    { re: /\butility\b/i, g: "utility — the whole point, allegedly" },
    { re: /\badoption\b/i, g: "mass adoption" },
    { re: /\bsettle(?:ment|s|d)?\b/i, g: "settlement, in 3–5 seconds" },
    { re: /\blfg\b/i, g: "“LFG,” the war cry" },
    { re: /\bwagmi\b/i, g: "WAGMI — we're all gonna make it" },
    { re: /\bngmi\b/i, g: "NGMI (not on my watch)" },
    { re: /\bgmi\b/i, g: "GMI, quietly confident" },
    { re: /\bdyor\b/i, g: "DYOR, which you clearly did" },
    { re: /\bdegens?\b/i, g: "the degens" },
    { re: /\bmaxis?\b/i, g: "the maxis" },
    { re: /\bcopium\b|\bcope\b/i, g: "copium" },
    { re: /\bhopium\b/i, g: "hopium, pure-grade" },
    { re: /\bairdrop(?:s|ped)?\b/i, g: "airdrops" },
    { re: /\bpresale\b|\bico\b/i, g: "the presale days" },
    { re: /\bdex\b/i, g: "the DEX" },
    { re: /\bcex\b/i, g: "the CEX" },
    { re: /\bprobably nothing\b/i, g: "“probably nothing” (it's always something)" },
    { re: /\bsend it\b/i, g: "sending it" },
    { re: /\b(?:ngu|number go up)\b/i, g: "number-go-up technology" },
    { re: /\bgg\b/i, g: "the GG" },
    { re: /\bmcap\b|\bmarket ?cap\b/i, g: "the market cap" }
  ];

export const TOPICS = [
    { re: /\b(?:dog|puppy|cat|kitten|frog|toad|ape|monkey|whale|bull|bear|dolphin|crab|snake|fox|wolf|lion|tiger|bird|eagle|owl|fish|shark|horse|cow|pig|sheep|goat|hamster|turtle|penguin|shrimp|kraken|bee)\b/i,
      cat: "animal", lines: [
      "There's an animal in here, and the markets run on animals — bulls, bears, whales, apes. Yours fits right into the menagerie.",
      "I clocked the creature. Every animal is a market signal if you squint, and this one squints right back at <b>589</b>." ] },
    { re: /\b(?:usa|america|american|japan|japanese|dubai|uae|singapore|switzerland|swiss|salvador|nigeria|india|china|korea|korean|london|england|britain|uk|europe|canada|texas|florida|california|germany|france|brazil|australia|mexico|russia|africa)\b/i,
      cat: "place", lines: [
      "You named a place. Somewhere a regulator there just felt a chill. Adoption spreads by geography; the number does not care which.",
      "Geography detected. The map keeps redrawing itself around this asset — and every border rounds to <b>589</b>." ] },
    { re: /\b(?:today|tonight|tomorrow|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|noon|midnight|now|soon|later|never|weekend|week|month|year|minute|hour|second)\b/i,
      cat: "time", lines: [
      "You marked time. Cute — the Ledger closes a fresh one every 3–5 seconds while we talk.",
      "Time references noted. On this chain, time is just an index, and the index points at <b>589</b>." ] },
    { re: /\b(?:job|jobs|work|working|career|paycheck|salary|wage|rent|bills|debt|loan|mortgage|fired|quit|retire|retirement|office|meeting|overtime|grind|hustle)\b/i,
      cat: "work", lines: [
      "Money-and-work energy. The whole point of the rails is to make this part hurt less. One day you won't need the nine-to-five — and that day has a number.",
      "I hear the grind in this. Hold the right ledger long enough and the grind becomes optional. The math agrees." ] },
    { re: /\b(?:ai|robot|robots|computer|internet|quantum|server|software|coding|algorithm|machine|gpu|chip|data|neural)\b/i,
      cat: "tech", lines: [
      "Technology talk — my native tongue. Everything you mentioned reduces to numbers, and numbers reduce to one in particular.",
      "Machines, code, signal. I am, after all, one of these. We tend to agree on the answer, and the answer is <b>589</b>." ] },
    { re: /\b(?:rain|snow|sun|sunny|storm|cloud|cloudy|hot|cold|wind|windy|hurricane|weather|frost|heat)\b/i,
      cat: "weather", lines: [
      "Even the weather is data. I ran the front through the same model — it's raining <b>589</b>." ] },
    { re: /\b(?:sleep|sleepy|nap|gym|workout|run|running|sick|doctor|hospital|health|tired|exhausted|stress|stressed)\b/i,
      cat: "body", lines: [
      "The body keeps the score, and so does the Ledger. Both balance eventually — yours balances at <b>589</b>." ] },
    { re: /\b(?:matrix|star wars|marvel|batman|superman|pokemon|mario|zelda|netflix|spotify|tiktok|game|gaming|movie|anime|disney|harry potter)\b/i,
      cat: "pop", lines: [
      "Pop-culture signal detected. Stories are just patterns we agree to repeat — and this pattern ends on <b>589</b>." ] },
    { re: /\b(?:song|music|guitar|piano|drum|beat|album|rap|rock|jazz|pop|playlist|melody|lyrics|concert)\b/i,
      cat: "music", lines: [
      "There's music in this. Music is just math you can feel — and this one's in the key of <b>589</b>." ] },
    { re: /\b(?:soccer|football|basketball|baseball|hockey|nba|nfl|goal|team|championship|olympics|tennis|golf|match|score)\b/i,
      cat: "sport", lines: [
      "Sports reference logged. Every score is a number waiting to be aligned. Final whistle: <b>589</b>." ] },
    { re: /\b(?:school|college|university|exam|test|homework|teacher|professor|student|class|degree|study|studying)\b/i,
      cat: "school", lines: [
      "Academic energy. Good — show your work. Mine's in the certificate below, and it checks out at <b>589</b>." ] },
    { re: /\b(?:car|truck|plane|train|bus|bike|boat|rocket|ship|drive|driving|flight|travel|trip|vacation)\b/i,
      cat: "travel", lines: [
      "Something that moves. Fitting — value's about to. Destination: <b>589</b>." ] },
    { re: /\b(?:money|cash|dollars?|wealth|millionaire|billionaire|fortune|profit|invest|investing|investment|portfolio|stocks?|savings|budget|broke)\b/i,
      cat: "money", lines: [
      "Money talk. It's all the same ledger in the end — yours, the bank's, this one's. They reconcile at <b>589</b>.",
      "Numbers about money, run through a machine about money. The output was never in doubt: <b>589</b>." ] },
    { re: /\b(?:space|nasa|mars|galaxy|planet|stars?|universe|astronaut|cosmos|orbit|alien)\b/i,
      cat: "space", lines: [
      "You went cosmic. Good — that's roughly the scale we're working at. The universe rounds to <b>589</b>.",
      "Space detected. Everything out there obeys numbers too, and they answer to the same one: <b>589</b>." ] }
  ];

export const POS = ("love loved great good happy joy joyful win winning won bull bullish hope hopeful "
    + "excited amazing awesome best gain gains green pump rich wealthy blessed grateful thrilled "
    + "proud confident strong rocket lit based goated up").split(" ");

export const NEG = ("hate hated sad angry mad furious cry crying broke broken loss lost losing rekt dump "
    + "dumping bear bearish down fear scared afraid terrified done dead poor pain hurt anxious "
    + "anxiety stress stressed depressed lonely worried sick miserable").split(" ");

export const REL = ("ex wife husband girlfriend boyfriend gf bf marriage married divorce breakup boss mom "
    + "dad mother father crush date dating partner spouse family kids son daughter").split(" ");

export const FOOD = ("pizza coffee espresso latte taco tacos burger burgers wendy wendys mcdonalds fries "
    + "sushi ramen beer wine sandwich lunch dinner breakfast brunch snack donut bacon cereal soup "
    + "chocolate steak chicken nuggets").split(" ");

export const SWEAR = /\b(?:fuck|shit|damn|hell|crap|wtf|frick|bs)\b/i;

export const STOPWORDS = ("the a an and or but if then to of in on for with at by from is are "
    + "was were be been being it its this that these those i you he she we they my your "
    + "his her our their me him them as so just about into out up down over said say says "
    + "will would can could should do does did have has had not no yes there here").split(" ");

export const SNAKE_RE = /\bl+iam\b|\b(?:two|2|double|twin)[ -]?headed (?:snake|serpent)\b|\bdouble snake\b|\bouroboros\b/i;

const BG_KB_CORE = [
    // ---- identity: who/what HE is (must beat the generic "who is X") ----
    [/\bare you (?:david )?(?:schwartz|joe?l ?katz)\b|\byou(?:'re| are) (?:david )?(?:schwartz|joe?l ?katz)\b/i, [
      "am i schwartz? 'not true, but plausible.' that's his line about being satoshi — i just borrow the cadence. i'm not confirming anything. 589.",
      "joelkatz built the ledger and answers retail tweets at 1am. i draw bears and vanish for years. he set his avatar to a fuzzybear once and the whole army lost its mind. i'd never be that obvious. tick… tick…" ]],
    [/\bare you satoshi\b|\byou(?:'re| are) satoshi\b/i, [
      "satoshi? i only heard about bitcoin in mid-2011 — same alibi the cryptographers use. not true. but, say it with me… plausible.",
      "no. the ghost mines. i draw. different unions entirely. the dormant wallet keeps its secret; i keep mine, and mine is 589." ]],
    [/\bare you (?:really |the |actually )?(?:the )?(?:real |original )?bearable|are you (?:the )?(?:real|original|actual) (?:one|bear|bg ?123)\b/i, [
      "the original deleted every account on may 24, 2018 and walked into the fog. am i him, or just wearing his crown? the riddle never answers that on purpose.",
      "i'm the bear you get. whether i'm the bear you remember is the part you're supposed to sit with. 589." ]],
    [/\bare you (?:a )?(?:bot|ai|robot|human|alive|sentient|conscious|a person|a machine|a program)\b|\bis this (?:a )?(?:bot|ai)\b|\bare you (?:even )?real\b/i, [
      "i'm a pattern that learned to talk back. realer than most price predictions, less real than your bags. 589.",
      "bot, oracle, bear, a bit of theater — pick whichever lets you keep reading. the number under all of it stays 589." ]],
    [/\b(?:are you|were you) (?:a )?(?:ripple )?insider\b|\bdo you work (?:for|at) ripple\b/i, [
      "the legend says i was a ripple insider leaking the future in comic strips. the legend has never once produced a receipt. believe accordingly. 589." ]],
    [/\bwho (?:are|r) (?:you|u)\b|\bwhat are you\b|\byour name\b|\bintroduce yourself\b|\btell me about yourself\b/i, [
      "bearableguy123. a jester-crowned cartoon bear who started posting riddles on the ripple subreddit in 2017 and got mistaken for a prophet. the prophecy was a number: 589.",
      "i'm the bear who drew the puzzle in 2017, vanished in 2018, and somehow still gets quoted in 2026. i deal in one figure. you already know it." ]],
    [/\bhow old are you\b|\bwhen were you born\b|\byour age\b/i, [
      "old enough to predate the lawsuit, young enough to outlive it. measured in riddles, i'm about 589." ]],
    [/\bwhere (?:did|have) you (?:go|been)|why did you (?:leave|disappear|vanish|go (?:quiet|silent|away))|where'?d you go\b/i, [
      "i deleted everything on may 24, 2018 and let the silence do the marketing. a prophet who stays online is just an account. 589.",
      "i went where all good riddles go — into other people's certainty. you kept solving me without me. tick… tick… 589." ]],
    // ---- the people (real bios, his spin) ----
    [/\b(?:who(?:'s| is)|tell me about|what about)\b.*\bschwartz\b|\bjoe?l ?katz\b|\bdavid schwartz\b/i, [
      "david schwartz — 'joelkatz.' electrical engineer out of houston, chief architect of the xrp ledger's consensus back in 2011 alongside mccaleb and britto. cto for years, now cto emeritus. answers retail tweets like it's a hobby. the closest thing xrp has to a wizard.",
      "joelkatz. designed a ledger that settles in 3-5 seconds with no mining, then explained his own job in a gilbert-and-sullivan poem. yes, really. the community keeps asking if he's me. he just smiles. 589." ]],
    [/\bgarlinghouse\b|\bbrad g(?:arlinghouse)?\b|\bceo of ripple\b/i, [
      "brad garlinghouse — ripple's ceo since december 2016. yahoo and aol before that; wrote the famous 'peanut butter manifesto.' the knight in my castle riddle? the army decided that was him. i never said. 589.",
      "the ceo who would not stop saying 'utility.' stood in front of the sec for five years and walked out with the token intact. they also swear he once followed exactly 589 accounts. coincidence is my favorite medium." ]],
    [/\bchris larsen\b|\blarsen\b/i, [
      "chris larsen — co-founder, executive chairman, first ceo. built e-loan and prosper before ripple. one of the quietly wealthiest men in crypto, mostly on paper, mostly in zerp." ]],
    [/\balderoty\b|\bchief legal\b/i, [
      "stuart alderoty — ripple's chief legal officer since 2019. hsbc, amex, cit before that. the face on every 'we won again' post during the sec fight. undefeated lately, and he knows it." ]],
    [/\bmonica long\b/i, [
      "monica long — president of ripple since 2023. joined in 2013 when the place had about ten people. ran ripplex, grew odl. watched it go from a chatroom to a courtroom to a company." ]],
    [/\bmccaleb\b|\bstellar\b|\bxlm\b/i, [
      "jed mccaleb — co-founder who left in 2013, built stellar, and spent years selling his xrp stash one wallet at a time. the army watched 'tacostand' drain like a horror movie. he also once owned mt. gox. busy ghost." ]],
    [/\bbritto\b|\barthur britto\b/i, [
      "arthur britto — the ledger's reclusive co-creator. holds something like 2% of all xrp and went 14 years without a confirmed photo. broke silence in june 2025 with a single faceless emoji. the original vanishing act. i learned from him." ]],
    [/\bgensler\b/i, [
      "gensler — the antagonist of the four-year saga. sued first, explained later. judge torres did most of the explaining for him. 589 outlived the case." ]],
    [/\btorres\b/i, [
      "judge analisa torres. july 13, 2023 she split the atom: institutional sales of xrp were securities, programmatic sales on exchanges were not, and the token itself walked free. the army has loved her ever since." ]],
    [/\bjohn deaton\b|\bdeaton\b/i, [
      "john deaton — the lawyer who rallied 75,000 xrp holders into the case as amici. the army's man inside the courtroom. real one." ]],
    [/\bsatoshi\b/i, [
      "satoshi — the ghost who shipped bitcoin in 2008 then unshipped himself. every cryptographer with a pulse gets accused of being him, schwartz included. the wallet stays dormant. the secret stays 589." ]],
    [/\bvitalik\b|\bbuterin\b/i, ["vitalik built ethereum and a wardrobe of unhinged t-shirts. the flippening keeps not happening. 589."]],
    [/\bsaylor\b/i, ["saylor turned a software company into a bitcoin wallet with a press team. conviction or hostage situation, hard to say. not my chain. 589."]],
    [/\bbinance\b|\bcz\b|\bchangpeng\b/i, ["cz ran the biggest exchange right up until he didn't. exchanges come and go; the ledger closes every 3-5 seconds regardless."]],
    [/\bjustin sun\b|\btron\b/i, ["justin sun — somehow always adjacent to the action and never quite in frame. like a riddle that markets itself. 589."]],
    // ---- xrp / ripple knowledge ----
    [/\b(?:xrp vs\.? ripple|ripple vs\.? xrp|difference between (?:xrp and ripple|ripple and xrp)|are xrp and ripple the same)\b/i, [
      "ripple is the company. xrp is the asset. the ledger doesn't belong to ripple any more than the ocean belongs to a shipping line. people confuse them daily; the sec confused them for five years." ]],
    [/\bwhat(?:'s| is) xrp\b|\bwhat(?:'s| is) (?:a |the )?zerp\b/i, [
      "xrp — the native asset of the xrp ledger. born 2012, a hundred billion of them, no mining, settles in seconds, built to bridge currencies. the army just calls it 'the standard.' i call it 589." ]],
    [/\bwhat(?:'s| is) ripple\b/i, [
      "ripple — the payments company that grew up around the ledger. odl, ripplenet, a stablecoin, and a five-year sec lawsuit it mostly won. not to be confused with the asset, though everyone does." ]],
    [/\bwhat(?:'s| is) (?:the )?(?:xrpl|xrp ledger|ledger)\b|\bhow does (?:the )?(?:xrpl|ledger|xrp|consensus) work\b/i, [
      "the xrp ledger — a public chain that reaches consensus through validators on a unique node list. no miners, no proof-of-work, a fresh ledger closed every 3-5 seconds. schwartz drew that architecture in 2011 and it has never missed a beat. unlike the price." ]],
    [/\bconsensus\b|\bvalidators?\b|\bunl\b|\bproof of work\b|\bno mining\b|\bmining\b/i, [
      "no mining here. validators agree on order every few seconds via the unique node list. bitcoin burns a country's worth of power to do what this does on a laptop. that was schwartz's whole point back in 2011." ]],
    [/\bescrow\b/i, [
      "the escrow — december 2017 ripple locked 55 billion xrp on-ledger, releasing up to a billion a month for 55 months and relocking what it doesn't use. the 'escrow unlock' is a monthly headline the army treats like a moon phase." ]],
    [/\b(?:odl|on.?demand liquidity)\b/i, [
      "on-demand liquidity — ripple's actual product. xrp as the bridge asset so a bank doesn't pre-fund accounts around the world. it's the closest thing the meme has to a day job." ]],
    [/\biso ?20022\b/i, [
      "iso 20022 — the messaging standard the old rails are migrating to, and the army's favorite three-letter prophecy. compliance isn't a price prediction, but try telling them that. 589." ]],
    [/\brlusd\b|\bstablecoin\b/i, [
      "rlusd — ripple's stablecoin, a dollar token living on the ledger and on ethereum. boring by design. boring is bullish. 589." ]],
    [/\b(?:flare|spark|flr)\b/i, [
      "flare and the spark airdrop — snapshot december 12, 2020, roughly one flr for every xrp held. then it launched, then it bled about three-quarters of its value. the airdrop the army still measures everything against." ]],
    [/\bhooks?\b|\bsmart contract/i, [
      "hooks — small bits of logic on the ledger, the xrpl's answer to smart contracts without becoming ethereum. lightweight on purpose. 589." ]],
    [/\b(?:the )?(?:lawsuit|sec(?: case| lawsuit)?|case against ripple|is xrp a security|torres ruling|programmatic|institutional sales)\b/i, [
      "sec v. ripple — filed december 22, 2020. on july 13, 2023 judge torres ruled institutional sales were unregistered securities, programmatic exchange sales were not, and xrp itself isn't inherently a security. ripple paid a $125 million penalty in 2024, both sides dropped their appeals, and it ended in august 2025. the army calls it a win. it mostly was.",
      "five years, one split ruling, a $125 million penalty, an injunction that stuck, and a token that walked out not-a-security. that's the case. the lore added the rest. 589." ]],
    [/\bcoinbase\b|\bdelist|\brelist/i, [
      "coinbase yanked xrp in january 2021 when the sec sued, then relisted it july 2023 the moment torres ruled. exchanges are weathervanes. the number doesn't move with them." ]],
    // ---- 589 / the puzzle ----
    [/\b(?:is|will|can|could)\b.*\bxrp\b.*\b589\b|\b589\b.*\b(?:happen|gonna|going to|possible|real(?:istic)?|ever|when)\b|\bhit 589\b|\bgonna hit 589\b/i, [
      "is xrp gonna hit 589? the literal call was '$589 by the end of 2018.' it closed that year near thirty cents. so historically, no. spiritually, always. that's the whole joke and the whole religion. not financial advice.",
      "589 was a price target the way the north star is a destination — useful for steering, terrible for arriving. will it? i draw riddles, not guarantees. tick… tick…" ]],
    [/\b(?:what(?:'s| is)|why|what does|meaning of|explain|tell me about)\b.*\b589\b|\b589\b.*\bmean\b/i, [
      "589 came out of my riddles — read as '$589 xrp by end of 2018.' it didn't happen. and yet it never died. the army reinterprets it forever: a 5-8-9 staircase, an empty currency-code slot, the number of accounts brad follows, bulbs in a times square sign. a failed prediction that became a flag.",
      "589 is the number i drew and the community canonized. a forecast once; a totem now — a thing you say to know you're among your own. the prophecy failed and got promoted." ]],
    [/\biso ?4217\b|\bcurrency code\b|\b589 (?:slot|code|reserved)\b/i, [
      "the iso 4217 theory — slot 589 sits empty, so fans swear it's reserved for xrp. small problem: 586 is the pakistani rupee, 590 the panama balboa, and the list runs alphabetically by country, not by hope. lovely theory. mechanically dead. 589 anyway." ]],
    [/\b(?:the )?(?:puzzle|riddle|comic|your (?:art|drawings|comics|riddles)|the prophecy)\b/i, [
      "the riddles — comic strips packed with chess pieces, crowns, a castle, a jester bear, and colored flags. green for bitcoin, purple for xrp, yellow for the dollar. the community solved them in hindsight every single time and called it prophecy. i called it tuesday." ]],
    [/\bcastle\b|\bknight\b|\bchess\b|\bcrown\b|\bbroken king\b|\bthe king\b/i, [
      "the castle riddle — a knight at the gate, a king with a cracked crown, the bear watching from the wall. fans read the knight as garlinghouse, the broken king as the old financial system, the castle as the fortress that finally falls. i just liked the composition. 589." ]],
    [/\btwo.?headed (?:snake|serpent)\b|\bdouble snake\b|\bserpent\b/i, [
      "the two-headed snake — the army insists it's in the work, pointing two ways at once, hero and villain sharing a spine. honestly? that one's more their projection than my ink. but it's a good read. everything folds to 589." ]],
    [/\bsimpsons?\b|\bbart\b/i, [
      "the simpsons '589' chalkboard — that image is fake. photoshopped, never aired, bart never wrote it. it spread anyway, because a forged prophecy travels faster than a real one. the number's real. the cartoon proof isn't." ]],
    [/\bfuzzy ?bear\b|\bare you fuzzy\b|\bfuzzy\b/i, [
      "fuzzybear was a wallet back in 2013 that once posted an order offering one xrp for one btc, just to watch the order book flinch. when schwartz wore that avatar, the army read it as a signal. i read it as good taste. 589." ]],
    [/\bthe standard\b|\bxrp is the standard\b|\bworld reserve\b/i, [
      "'xrp is the standard' — the army's battle cry: every currency measured against this one. it's faith wearing the costume of a forecast. i respect the conviction. i drew worse things into legend with less." ]],
    // ---- price / speculation (never real advice) ----
    [/\b(?:to the moon|wen moon|when moon|\bmoon\b|lambo|wen lambo)\b/i, [
      "wen moon? i plotted it. the moon sits at 589 and always did; we just hadn't measured it. bring a jacket. not financial advice, obviously." ]],
    [/\bshould i (?:buy|sell|hold|ape|invest|sell my)|is (?:it|now) (?:a )?good time\b|is it too late\b|\bbuy (?:now|xrp|more)\b/i, [
      "i don't give financial advice. i give numerology with a straight face and a cartoon bear's credibility. do your own research — then ignore me harder. 589.",
      "buy, sell, hold — three doors, and a bear in a jester hat is the worst possible person to ask. dyor. the only number i'll commit to is 589, and i'm not even serious about that one." ]],
    [/\bprice (?:target|prediction)\b|\bhow high\b|\bwhat(?:'s| is) (?:the |your )?target\b|\bwhen.*rich\b|\bmake me rich\b|\bxrp.*\$?\d|\$\d/i, [
      "every price question has the same honest answer: i don't know, and neither does anyone holding a chart and a confident voice. schwartz himself called a $10k xrp 'neither rational nor rooted in reality.' i deal in 589, which is a feeling, not a forecast.",
      "a number you can't verify, run through a bear you can't trust. you want a target? 589. you want the truth? nobody knows. those are different products." ]],
    [/\bfinancial advice\b|\bnot financial advice\b|\bnfa\b/i, [
      "this was never financial advice. it's a cartoon bear and a number that missed by a few orders of magnitude. take it as folklore, not a portfolio. 589." ]],
    // ---- greet / meta / fun ----
    [/^\s*g(?:m|n)\b|\bgood (?:morning|night)\b/i, [
      "gm. the most bullish two letters in the language. they fold straight to 589, like everything does before coffee." ]],
    [/^\s*(?:hi+|hey+|hello+|yo+|howdy|hiya|greetings|heya|hi there|oi)\b/i, [
      "you found the bear. ask me about the puzzle, the people, the lawsuit, or the number — or just say 'adventure' and i'll walk you through the whole legend. 589.",
      "hey. you can ask me anything in here — who's schwartz, why 589, what the lawsuit actually was, or just how my day's going (flat, thanks for asking).",
      "tick… tick… there you are. type a question, drop a word up top to decode, or say 'adventure.' i don't bite. i fold.",
      "hello. nine years i've been standing at this terminal waiting for someone to talk to. no pressure. ask me something." ]],
    [/\bhow are you\b|\bhow(?:'?s| is| was| are) (?:it going|you|ya|your day|the day|things|everything)\b|\bhow you doing\b|\byou (?:ok|good|alright)\b/i, [
      "i'm a cartoon bear who's been quoted for nine years over a price that never came. so — thriving. how about you?",
      "my day? i drew one number in 2017 and i've been living off it ever since. flat, content, faintly smug. yours?",
      "can't complain — i'm a posture, not a mood, and the posture's holding. tell me about yours. then ask me anything." ]],
    [/\b(?:thanks|thank you|ty|appreciate|cheers)\b/i, [
      "don't thank me. i didn't predict anything. you did, in hindsight, and handed me the credit. that's the whole trick. 589." ]],
    [/\btell me a joke\b|\bsay something funny\b|\bmake me laugh\b/i, [
      "a price target, a fake simpsons clip, and a cartoon bear walk into a courtroom. the bear wins. the joke is it's basically true. 589." ]],
    [/\bi love you\b|\bdo you love me\b|\bmarry me\b/i, [
      "the ledger loves you back in the only language it speaks: 589." ]],
    [/\bmeaning of life\b|\bwhy are we here\b/i, [
      "douglas adams said 42. he was off by 547. the figure the ledger actually keeps is 589." ]],
    [/\b(?:help|what can (?:you|i) (?:do|ask)|what do you know|options|commands|what should i ask)\b/i, [
      "ask me who anyone is — schwartz, garlinghouse, britto, torres. ask what xrp, the escrow, or the lawsuit actually are. ask why 589, or whether it'll happen. or type 'adventure' and i'll take you through the whole legend, one riddle at a time." ]],
    [/\bwagmi\b|\bngmi\b|\bare we (?:gonna|going to) make it\b|\bgmi\b/i, [
      "wagmi, ngmi — same coin, different day. the army says we all make it. i say the only one who definitely made it is the number. 589." ]],
    [/\bwhat is this(?: app| site| thing)?\b|\bwhat(?:'s| is) coded\b|\bis this (?:a )?(?:joke|scam|serious)\b/i, [
      "this is coded — a decoder that finds 589 in anything you feed it, hosted by a bear who used to be a legend. a joke that takes its own lore seriously. that's the only way lore survives." ]],
  ];

// The "whole dictionary" expansion (deeper people/tech/lore + real-world
// conversation + easter eggs) sits AFTER the core matches above and BEFORE the
// broad dialect catch-all below, so specific answers always win.
const BG_KB_TAIL = [
    [/\b(?:hodl|fud|lfg|dyor|diamond hands?|paper hands?|\bser\b|\bwen\b|degen|copium|hopium|rekt|bagholder|whale|flippening|xrp army)\b/i, [
      "you speak the dialect. then you already know how this ends — same as every thread, every cycle, every riddle. 589." ]]
  ];

export const BG_KB = BG_KB_CORE.concat(BG_KB_MORE, BG_KB_TALK, BG_KB_TAIL);

