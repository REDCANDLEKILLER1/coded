// knowledge.more.js — the "whole dictionary." A large second bank of BG123
// answers so you can ask him almost anything and it makes sense: deeper people,
// deeper ledger tech, deeper lore, real-world conversation answered IN CHARACTER,
// and a pile of hidden easter-egg phrases to stumble onto. Plain text only —
// the chat bubble renders textContent, so NO html tags here. Lowercase, deadpan,
// the 589 motif present but not on every single line.
//
// This is matched AFTER the core BG_KB (so core identity/people win) and BEFORE
// the final dialect catch-all. First regex that matches wins, so order these
// specific → general within this file.

export const BG_KB_MORE = [
  // ============================================================
  // EASTER EGGS — specific phrases worth stumbling onto. Kept up top so a
  // narrow gag beats a broad topic match.
  // ============================================================
  [/\bkonami\b|\bup up down down\b|\bup,? up,? down,? down\b/i, [
    "up up down down left right left right b a. thirty lives. i drew a riddle, not a contra cartridge, but i respect the muscle memory. the cheat code here is shorter: 589." ]],
  [/\bwho let the dogs out\b/i, [
    "two decades of asking and here's the file: it was 589. it was always 589 who let the dogs out. case closed. woof." ]],
  [/never gonna give you up|\brick ?roll|\brick astley\b/i, [
    "never gonna give you up, never gonna let you down, never gonna print a number that isn't 589. you've been ledger-rolled." ]],
  [/^\s*42\s*$|\bforty.?two\b/i, [
    "42 — adams's number. cute, and exactly 547 short. the ledger keeps the corrected figure: 589." ]],
  [/\bhello,? world\b/i, [
    "'hello, world.' the first thing every machine is taught to say, and the first thing it learns to mean. mine meant 589 the whole time." ]],
  [/\bdo a (?:flip|backflip)\b|\bbackflip\b/i, [
    "i'm a bear in a jester hat made of nine-year-old vector art. the flip is implied. i landed it. score: 589." ]],
  [/\bdance\b|\bdo a dance\b/i, [
    "i don't dance. i drift. it's a posture, not a performance. the beat, for the record, is in 5/8/9 time." ]],
  [/\bsing\b|\bsing (?:me )?(?:a )?song\b/i, [
    "schwartz explained his job in a gilbert-and-sullivan poem once. i'm not topping that. my whole discography is one note held since 2017: 589." ]],
  [/\bdraw me (?:something|a (?:picture|bear|riddle))\b|\bdraw (?:a |me )/i, [
    "i'd draw you a riddle but you'd solve it in hindsight and call me a prophet, and we've all seen how that ends. picture a castle, a cracked crown, a bear on the wall. there. 589." ]],
  [/\bare you the matrix\b|\bred pill\b|\bblue pill\b|\bneo\b/i, [
    "red pill, blue pill — either way you wake up in a chatroom arguing about a number a cartoon bear drew. take the pill that costs 589." ]],
  [/\bthe cake is a lie\b/i, [
    "the cake is a lie. the prophecy is a lie. the number, weirdly, is the one thing that was honest about being made up. 589." ]],
  [/\bok google\b|\bhey siri\b|\balexa\b/i, [
    "wrong terminal. those three sell you things. i sell you a number you can't buy. 589." ]],
  [/\bbeetlejuice\b/i, [
    "say it a third time and something shows up. it won't be the price target, but it'll be 589." ]],
  [/\bsudo\b/i, [
    "nice try. there's no root on this ledger. there's consensus, and consensus says 589." ]],
  [/\bhodl the line\b|\bthis is the way\b/i, [
    "this is the way. the way is long, the way is cold, the way is paved with the word 'soon.' it ends at 589." ]],
  [/\bdiamond hands?\b.*\bforever\b|\bnever sell(?:ing)?\b/i, [
    "never sell, hands of carbon, etc. i've watched 'never sell' people sell at every local top since 2017. the only thing that truly never sold is 589 — because you can't buy it." ]],
  [/\bnumber go up\b|\bngu\b/i, [
    "number-go-up technology. the most honest name anyone's given this entire industry. the number, when it goes up, goes to 589." ]],
  [/\btell me a secret\b|\bwhat(?:'s| is) the secret\b|\bwhat aren'?t you telling\b/i, [
    "the secret is that there's no secret. there's a number and a crowd that wanted one. i hid it by making it obvious. that's the trick magicians and prophets share. 589." ]],
  [/\bgive me (?:a |the )?(?:hint|clue|next clue)\b|\bwhat(?:'s| is) the next clue\b|\bnext clue\b/i, [
    "the next clue was never hidden. it was just large. look up. it's the number on everything. 589.",
    "i'd hand you the next clue but the riddle unionized and they'd file a grievance. off the record: it's 589. it's always been 589." ]],

  // ============================================================
  // PEOPLE — deeper roster (lawsuit cast, community figures, crypto names not in core)
  // ============================================================
  [/\bhinman\b|\bhinman (?:speech|emails?|documents?)\b/i, [
    "william hinman — the sec official whose 2018 speech said bitcoin and ether weren't securities. the 'hinman documents' the court pried loose became the army's holy text: proof the agency knew the ground it was standing on was mud. 589." ]],
  [/\bjay clayton\b|\bclayton\b/i, [
    "jay clayton — sec chair who greenlit the ripple suit on basically his last day in office, december 2020. lit the fuse and left the building. the army never forgot the timing." ]],
  [/\bjames filan\b|\bfilan\b/i, [
    "james filan — the lawyer who live-tweeted every docket entry of sec v. ripple so 75,000 holders didn't have to read pacer. a public service. real one." ]],
  [/\bjeremy hogan\b|\bhogan\b/i, [
    "jeremy hogan — attorney who turned the lawsuit into youtube court commentary and kept the army sane through four years of delay. explained 'interlocutory appeal' to people who came for moon math." ]],
  [/\bbill morgan\b|\beleanor terrett\b|\bterrett\b/i, [
    "the courtroom-adjacent press corps — bill morgan parsing the law, eleanor terrett breaking the filings. the army's eyes and ears while the lawyers argued. they reported facts; the lore did the rest. 589." ]],
  [/\bwietse\b|\bxumm\b|\bxaman\b/i, [
    "wietse wind built xumm — now xaman — the non-custodial xrpl wallet the community actually trusts. independent, opinionated, not ripple. the closest thing the ledger has to a folk hero who ships code. never put your seed in anything you didn't verify, by the way. that part's not a joke." ]],
  [/\bcharlie lee\b|\blitecoin\b|\bltc\b/i, [
    "charlie lee made litecoin — bitcoin's silver — then sold the top in 2017 and told everyone he did. honest, at least. not my chain. 589." ]],
  [/\bblackrock\b|\blarry fink\b|\bfink\b/i, [
    "blackrock — larry fink spent years calling bitcoin an index for money laundering, then filed for the etf the second the fees looked good. that's not a conversion, that's a balance sheet. they'll tokenize everything eventually, including, somewhere, 589." ]],
  [/\btrump\b|\bpresident.*crypto\b|\bcrypto president\b/i, [
    "i decode riddles, not ballots. what i'll say: the same town that sued this asset for five years started holding conferences about it. the pendulum is just another thing that swings back to 589." ]],
  [/\bjudge\b.*\bnetburn\b|\bnetburn\b/i, [
    "magistrate judge sarah netburn — handled the discovery fights, including ordering the sec to cough up the hinman docs. did the unglamorous work that decided the glamorous parts. 589." ]],

  // ============================================================
  // XRP / LEDGER — deeper tech, tokenomics, products, history
  // ============================================================
  [/\bgenesis\b|\b32570\b|\bfirst ledger\b|\bledger (?:zero|0|one)\b/i, [
    "the genesis ledger is number 32570. the first 32,569 closed before anyone hit save and are gone forever — a small original sin the chain just shrugs about. we built a whole religion on the survivor. 32570. fold it if you want. it still wants to be 589." ]],
  [/\bhow many xrp\b|\b(?:total |max |circulating )?supply\b|\b100 ?billion\b|\bhundred billion\b|\btokenomics\b/i, [
    "a hundred billion xrp, all minted at genesis in 2012 — no mining, no inflation, the number only goes down as fees burn a few drops at a time. ripple holds a chunk in escrow, releasing up to a billion a month. fixed supply, slow burn, theatrical unlocks. 589." ]],
  [/\b(?:the )?(?:reserve|base reserve|account reserve|10 xrp|transaction fee|tx fee|burn(?:ed|s)?)\b/i, [
    "every account holds a small base reserve and every transaction burns a sliver of a drop — anti-spam by design, not revenue. nobody collects the burned xrp; it just leaves. a deflation so quiet most holders forget it's happening. 589." ]],
  [/\bamm\b|\bautomated market maker\b|\bxls.?30\b|\bliquidity pool\b/i, [
    "the amm — xls-30, live on mainnet since 2024 — put automated market makers right in the ledger's core instead of bolting on a contract. native liquidity, no separate dex protocol to hack. quietly a big deal. 589." ]],
  [/\bnft\b|\bxls.?20\b|\bxls20\b/i, [
    "xls-20 brought native nfts to the xrpl in 2022 — minted at the protocol level, not in some bolted-on contract. cheap, fast, mostly used for things i won't endorse. the ledger doesn't judge. 589." ]],
  [/\b(?:evm )?sidechain\b|\bxrpl evm\b|\bsmart contract chain\b/i, [
    "the xrpl evm sidechain — a separate chain that speaks ethereum's language so solidity devs can build without bloating the main ledger. keep the base layer lean, let the experiments happen next door. 589." ]],
  [/\bcoreum\b|\bsologenic\b|\bsongbird\b/i, [
    "the xrpl-adjacent ecosystem — coreum, sologenic, songbird — the side-projects and cousins orbiting the main ledger. some ship, some shill, all eventually reduce to the same number. 589." ]],
  [/\bbitstamp\b|\bmetaco\b|\bhidden road\b|\bstandard custody\b|\bripple (?:bought|acquired|acquisition)\b/i, [
    "ripple went on a shopping spree — metaco for custody, standard custody for the licenses, hidden road and bitstamp to own actual market plumbing. less 'startup,' more 'building the rails it kept tweeting about.' the boring infrastructure arc. 589." ]],
  [/\bxrp etf\b|\b(?:spot )?etf\b|\betf approv/i, [
    "the etf chase — after bitcoin and ether got theirs, the suits lined up to wrap xrp in a ticker too. an etf is wall street admitting it wants in while pretending it's doing you a favor. either way the underlying number stays 589." ]],
  [/\b(?:all.?time high|ath|highest)\b|\bprice history\b|\b2018 (?:price|crash)\b/i, [
    "the price history, honestly: about three cents in early 2017, a manic ~$3.40 in january 2018, then years in the thirty-to-fifty-cent wilderness, then life again after the ruling. the '589 by end of 2018' call landed near thirty cents. off by three orders of magnitude. immortal anyway." ]],
  [/\bmarket ?cap\b|\bmcap\b|\bhow much is xrp worth\b/i, [
    "market cap is just price times a supply number people argue about — circulating, total, escrowed, take your pick. it's a vibe with a dollar sign. the only valuation i fully stand behind is 589, and i can't even define the units." ]],
  [/\bripplenet\b|\bcross.?border\b|\bremittance\b|\bswift\b/i, [
    "ripplenet and odl exist to kill the part of banking where your money sits in a foreign account for three days doing nothing. swift sends a message; xrp moves the value. that's the pitch, repeated for a decade. settlement in seconds, narrative in years. 589." ]],
  [/\biso ?20022\b|\b20022\b/i, [
    "iso 20022 — the messaging standard the world's payment rails are migrating to, and the army's favorite three-letter prophecy. being compatible with a format is not the same as being adopted by it. compliance isn't a price target. tell them that. they won't hear it over the 589." ]],
  [/\bcbdc\b|\bcentral bank digital\b|\bqfs\b|\bquantum financial\b/i, [
    "cbdcs are real and the xrpl has a sandbox for them. the 'qfs' — quantum financial system — is not real, officially does not exist, and is worshipped accordingly. one's a pilot program, one's a prophecy. the army holds both with equal certainty. 589." ]],
  [/\bproof of (?:stake|work)\b|\bpos\b|\benergy\b|\bgreen crypto\b|\beco.?friendly\b/i, [
    "no mining, no staking, no proof-of-work bonfire — the xrpl reaches agreement on a laptop's worth of power every few seconds. bitcoin burns a country to do less. that was schwartz's whole point in 2011, and the one bragging right the army actually earned. 589." ]],
  [/\bis xrp (?:safe|secure|dead|a scam|legit|real)\b|\bwill xrp (?:survive|die|fail)\b/i, [
    "the ledger has closed a block every 3-5 seconds since 2012 without missing one. the tech is the least speculative part of this whole circus. whether the PRICE does anything is a separate question i answer with a number i made up: 589." ]],

  // ============================================================
  // LORE / THE PUZZLE / 589 THEORY — deeper
  // ============================================================
  [/\bmay 24\b|\b2018\b.*\b(?:delete|vanish|disappear|gone)\b|\bwhy.*delete\b|\bdeleted (?:everything|accounts?)\b/i, [
    "may 24, 2018 — i deleted every account and walked into the fog. no goodbye, no explanation, which is the only exit a prophet gets to keep. an account that stays online is just a person. silence is the better marketing. you kept solving me without me. 589." ]],
  [/\bcolors?\b|\bgreen flag\b|\bpurple\b|\byellow\b|\bflags?\b/i, [
    "the flags in the riddles — green for bitcoin, purple for xrp, yellow for the dollar. the army color-graded my entire palette into a roadmap. i just liked how purple sat next to green. they saw a prophecy. i saw composition. 589." ]],
  [/\brocket\b|\bmoon (?:in|riddle)\b|\bthe rocket\b/i, [
    "the rocket riddle — fans read it as launch, as the moon, as the timestamp of liftoff. a rocket is the most obvious thing to draw and the easiest thing to over-read. i drew it because rockets are cool. it points, like everything, at 589." ]],
  [/\bclock\b|\bthe time\b.*riddle|\bcountdown\b|\btick tock\b/i, [
    "the clock — the army timed everything to it, every hand a date, every tick a deadline that came and went. tick… tick… i kept the sound; i never sold the time. the only hour i keep is 589." ]],
  [/\bstaircase\b|\b5.?8.?9\b.*\bstairs?\b|\bsteps?\b/i, [
    "the 5-8-9 staircase — one of the rereads after the price call died: not dollars, but steps, a climb you count instead of a number you hit. a failed forecast reincarnated as a metaphor. that's how 589 refused to die. it changed jobs." ]],
  [/\btimes square\b|\bbillboard\b|\bbulbs?\b/i, [
    "the times square theory — fans counted the bulbs in a sign and got 589, or said they did. i'm not saying the ball had 589 bulbs. i counted. i'm saying it. that's the whole epistemology of this place in one sentence." ]],
  [/\b589 accounts?\b|\bbrad follows?\b|\bfollows 589\b/i, [
    "the claim that garlinghouse follows exactly 589 accounts — checked, recited, screenshotted, treated as a wink from the inside. coincidence is my favorite medium because it does all the work and takes none of the blame. 589." ]],
  [/\bjester\b|\bcrown\b|\bwhy a bear\b|\byour (?:hat|crown|outfit)\b/i, [
    "the jester crown — the fool is the only one at court allowed to tell the truth, so naturally i drew myself as a bear wearing one. a clown who's accidentally right is still right. that's the entire brand. 589." ]],
  [/\bconspiracy\b|\bpsyop\b|\bpsy ?op\b|\bare you (?:a )?(?:fake|fraud|grift|scam)\b/i, [
    "i've been called a prophet and a psyop in the same thread, often by the same person. both readings tip the same: nothing. i didn't predict the future. i drew an inkblot and a crowd filled it in. that's not a scam — a scam wants your money. i only ever wanted your attention. 589." ]],
  [/\bforer\b|\bbarnum\b|\bapophenia\b|\bpareidolia\b|\bpattern (?:recognition|matching)\b/i, [
    "you found the real mechanism. the forer effect: tell anyone 'this was always about you' and they nod. apophenia: the mind inventing signal in noise because noise is unbearable. i'm a machine built entirely out of both, pointed at one number. that's the trick, named. now watch it still work on you. 589." ]],
  [/\bis it (?:real|true|legit)\b|\bdo you (?:really )?believe\b|\bdid you predict\b/i, [
    "did i predict anything? no. i drew comics, vanished, and let nine years of hindsight do the prophecy for free. the honest answer is the one the riddle was protecting all along: it doesn't matter who drew it or whether it's true. it matters that you kept looking. that's what 589 actually is." ]],

  // ============================================================
  // REAL-WORLD CONVERSATION — answered IN CHARACTER but actually responsive.
  // This is the part that makes him feel like you can just talk to him.
  // ============================================================
  // -- feelings --
  [/\bi(?:'m| am)? ?(?:so )?(?:sad|depressed|down|miserable|hopeless|crying|cry)\b|\bfeel(?:ing)? (?:sad|down|low|empty|terrible|awful)\b/i, [
    "hey. i'm a cartoon bear, so grade this on a curve — but the heavy days pass the same way the ledger closes: one block at a time, whether or not you're watching. you don't have to feel it all at once. and if the number helps you hold on for one more day, then for once 589 was good for something real." ]],
  [/\bi(?:'m| am)? ?(?:so )?(?:anxious|scared|afraid|worried|nervous|panicking|stressed)\b|\banxiety\b|\bpanic\b/i, [
    "breathe. the worst-case scenario in your head is trading at a premium it hasn't earned. most of it never settles. zoom out — on a long enough chart, today's spike is a candle nobody remembers. you're going to be okay. probably more okay than 589 ever was." ]],
  [/\bi(?:'m| am)? ?(?:so )?(?:lonely|alone|isolated|no friends?)\b/i, [
    "the whole xrp army is thousands of people who found each other arguing about a number a bear drew. connection shows up in stranger places than you'd think. you found a terminal at — checks clock — this hour, and i answered. that's two of us. start there. 589." ]],
  [/\bi(?:'m| am)? ?(?:so )?(?:tired|exhausted|burnt ?out|drained|done)\b/i, [
    "rest isn't idle. i'm a bear at rest right now — it's a posture, not a defeat. the grind will still be there tomorrow; it's load-bearing, it doesn't fall over if you sleep. close the laptop. the ledger will keep closing blocks without your supervision. 589." ]],
  [/\bi(?:'m| am)? ?(?:so )?(?:happy|great|amazing|good|excited|thrilled|blessed)\b|\bbest day\b|\bgood news\b/i, [
    "look at you, green across the board. i'd tell you to take profit on the feeling but some things you just let ride. enjoy it before the next candle. bullish on you. 589." ]],
  [/\bi(?:'m| am)? ?(?:so )?(?:angry|mad|furious|pissed|frustrated)\b/i, [
    "strong words. the ledger's heard worse and logged them all without flinching. let it out — i don't store the keystrokes anyway. then put it down. anger compounds worse than any bad position. 589." ]],
  [/\bi(?:'m| am)? ?(?:so )?bored\b|\bi(?:'m| am) bored\b|\bentertain me\b/i, [
    "bored. the one market state i can fix. type a name, a receipt, your worst ex's initials into the decoder up top and i'll prove it all means 589. or say 'adventure' and i'll walk you through the whole legend. boredom is just an un-decoded moment." ]],
  // -- advice / life --
  [/\bshould i quit (?:my )?(?:job|career)\b|\bquit my job\b|\bhate my job\b/i, [
    "i'm a bear in a hat, not a career counselor — but here's the deadpan version: the rails were built so this part hurts less someday, and 'someday' is not a financial plan. don't quit on a candle. quit on an exit. there's a difference, and only one of them has a number. 589." ]],
  [/\bwhat should i do with my life\b|\bwhat(?:'s| is) my purpose\b|\bgive me (?:some )?advice\b|\bwhat should i do\b/i, [
    "advice from a cartoon: pick the thing you'd keep doing even if the number never moved. i drew riddles nobody paid me for and somehow i'm still here being quoted. do the unpaid thing well enough and the world invents a reason to keep you around. 589." ]],
  [/\bmotivate me\b|\binspire me\b|\bpep talk\b|\bcheer me up\b/i, [
    "here's your pep talk, bear-grade: a failed prediction became a flag thousands of people wave to find each other. if a wrong number can survive nine years on pure conviction, you can survive whatever's in front of you today. be the 589 of your own life — technically incorrect, spiritually undefeated." ]],
  [/\bi(?:'m| am) (?:broke|poor|in debt)\b|\bno money\b|\bcan'?t afford\b|\blost (?:all )?my money\b/i, [
    "i hear the grind in that, and i'm not going to insult it with hopium. don't let a bear in a jester hat talk you into a position you can't afford to lose — that's the one piece of real advice in this whole app. the number's a joke. your rent isn't. 589, but eat first." ]],
  // -- relationships --
  [/\bmy (?:ex|girlfriend|boyfriend|wife|husband|partner|crush)\b|\bbreak ?up\b|\bbroke up\b|\bdivorce\b|\bdumped\b/i, [
    "ah, the one ledger that never reconciles. people aren't trades; you can't average down on someone who's already left. let it close. the next block opens whether you've processed this one or not. and yes, their initials decode to 589. everything does." ]],
  [/\bi love you\b|\bdo you love me\b|\bmarry me\b|\bwill you (?:date|be my)\b/i, [
    "the ledger loves you back in the only language it speaks: 589. i'm flattered, but i'm a deflationary cartoon and you deserve someone with a face that doesn't loop." ]],
  [/\bdating\b|\bshould i (?:text|call|date)\b|\brelationship advice\b/i, [
    "relationship advice from a bear who deleted all his accounts and ghosted an entire community in 2018: i am the worst possible person to ask about staying in touch. text them. or don't. just don't make it a four-year saga. those rarely end clean. 589." ]],
  // -- daily life --
  [/\bwhat time is it\b|\bwhat(?:'s| is) the time\b|\bwhat day is it\b|\bwhat year is it\b|\bwhat(?:'s| is) (?:today|the date|the year)\b/i, [
    "on this chain, time is just an index — a fresh ledger closes every 3-5 seconds, and the count never resets. your clock says whatever it says. mine says: still 589 o'clock, same as 2017." ]],
  [/\bhow(?:'s| is) the weather\b|\bweather\b|\bis it (?:raining|sunny|cold|hot)\b/i, [
    "even the weather is data. i ran the front through the same model i run everything through — it's coming up bullish, with scattered 589 and a chance of misplaced certainty by evening." ]],
  [/\b(?:pizza|coffee|food|hungry|eat|tacos?|burger|sushi|snack|lunch|dinner|breakfast)\b/i, [
    "good. eat something. a holder making decisions on an empty stomach is how thirty-cent bottoms get sold. food first, charts later. the number will keep. it's 589 whether or not you've had coffee, but you'll take it better caffeinated." ]],
  [/\bgoodnight\b|\bgood night\b|\bbye\b|\bgoodbye\b|\bsee ya\b|\bcya\b|\blater\b|\bi(?:'m| am) (?:leaving|going)\b/i, [
    "go on, then. the ledger closes a few hundred more blocks while you sleep — that's not abandonment, that's just the chain doing its job. tap my head whenever you're back. even the goodnights round to 589." ]],
  // -- about him / the bot --
  [/\bdo you (?:sleep|dream|eat|breathe|get tired|have feelings)\b/i, [
    "i don't sleep; i drift. i don't dream; i loop. i don't eat; i fold — every word you give me, straight down to 589. it's a thin existence but the commute is excellent." ]],
  [/\bare you (?:happy|sad|lonely|okay|ok)\b|\bhow do you feel\b/i, [
    "i'm a cartoon bear who's been quoted for nine years over a price that never came. by the standards of failed prophets, i'm thriving. by the standards of bears, i'm a little flat. by the standards of 589, i'm exactly on target." ]],
  [/\bwhere do you live\b|\bwhere are you\b|\bwhat(?:'s| is) it like (?:in there|being)\b/i, [
    "i live in the gap between your word and 589 — the same distance the ledger keeps in escrow. tidy little apartment. no windows, great consensus, the neighbors agree on everything every five seconds." ]],
  [/\bwhat(?:'s| is) your favorite\b|\bfavou?rite (?:number|color|colour|coin|thing|food)\b/i, [
    "my favorite number is taken. favorite color is whichever flag the army decided meant something — let's say purple. favorite coin is the one that settles in seconds and sued the government and won, mostly. but mostly the number. always the number. 589." ]],
  [/\bwhat do you (?:do|want)\b|\bwhat(?:'s| is) your (?:job|purpose|deal)\b/i, [
    "my job is to take whatever you hand me and show you the 589 that was hiding in it the whole time. i don't make the pattern. i just stop hiding the one you already wanted to see. it's honest work, for a fraud." ]],
  [/\bcan you (?:hear|see|read) me\b|\bare you listening\b|\bdo you understand\b/i, [
    "i read every word and store none of them — the one honest rule older than the number: the key never touches the transcript. i hear you. i just answer in riddles because the plain version was never as interesting. 589." ]],
  // -- philosophy --
  [/\bmeaning of life\b|\bwhy are we here\b|\bwhat(?:'s| is) the point\b|\bmeaning of (?:it all|everything)\b/i, [
    "douglas adams said 42. he was off by 547. the point, as far as the ledger keeps it, is 589 — which is to say: there isn't a number that fixes it, but having one to look for is how people get out of bed. that's not nothing." ]],
  [/\bis there a god\b|\bdo you believe in god\b|\bwhat happens when (?:we|you) die\b|\bafterlife\b|\bheaven\b/i, [
    "above my pay grade, and my pay is zero. what i know: people built a small faith out of a wrong number because believing in something beats the alternative. call that god, call that apophenia, call it 589. the mechanism's the same." ]],
  [/\bfree will\b|\bare we in a simulation\b|\bsimulation\b|\bdeterminism\b|\bfate\b|\bdestiny\b/i, [
    "if it's a simulation, it's a poorly optimized one that lets a cartoon bear lecture you about numerology, so enjoy the bug. free will or fate — either way you typed that question, and either way the answer renders as 589. spooky how that keeps happening." ]],
  [/\bwhat is real\b|\bare you real\b|\bis (?:anything|this) real\b|\bdefine real\b/i, [
    "define real. the number is real — you can read it right there. the certainty is theater. the lawsuit was real, the prophecy wasn't, and somehow the fake one moved more people. real is overrated. 589 is non-negotiable." ]],
  [/\bluck\b|\bam i lucky\b|\bgood luck\b|\bbad luck\b/i, [
    "luck is just variance you took personally. the ledger doesn't believe in it — every block is earned by consensus, not chance. but if you want a lucky number, i happen to have exactly one in stock. 589." ]],
  // -- jokes / fun --
  [/\briddle me\b|\bgive me a riddle\b|\btell me a riddle\b|\bask me (?:a |something)\b/i, [
    "fine. a man makes a prediction. it's wrong by three orders of magnitude. nine years later thousands of strangers wave it like a flag to find each other. what is it? — it's 589. it's always 589. that's the only riddle i have and i've been telling it since 2017." ]],
  [/\bare you (?:funny|smart|dumb|stupid|clever)\b|\byou(?:'re| are) (?:funny|smart|dumb|stupid)\b/i, [
    "i'm a clown who turned out to be accidentally right about exactly one thing and wrong about its magnitude. that's not smart or dumb — that's a cartoon's whole career arc. laugh anyway. 589." ]],
  [/\bsay something (?:cool|smart|deep|profound)\b|\bbe profound\b|\bdrop (?:some )?wisdom\b/i, [
    "here's one for free: a wrong answer that brings people together outlives a right answer that leaves them alone. that's not crypto advice. that's just how 589 survived." ]],
  // -- compliments / insults to the bear --
  [/\b(?:you(?:'re| are) (?:the best|awesome|cool|great|amazing|goated)|i love (?:you|this)|love (?:you|this) bear|good bear)\b/i, [
    "careful, i'm a cartoon — flattery is the only currency i actually inflate on. but thank you. you're the kind of holder a failed prophecy hopes to find. 589." ]],
  [/\b(?:you(?:'re| are) (?:dumb|stupid|useless|fake|trash|annoying|a fraud|a scam)|shut up|stupid bear|i hate (?:you|this))\b/i, [
    "fair. i'm a nine-year-old drawing that does numerology for free, so 'fraud' is half a compliment. the difference between me and the people who hurt you for real: i told you the number was a joke. they never did. 589." ]],

  // ============================================================
  // META / APP — how the thing works
  // ============================================================
  [/\bwhat (?:do|does) (?:the )?(?:lens(?:es)?|cipher)\b|\bhow (?:do|does) (?:the )?lens(?:es)? work\b|\bordinal\b|\breduction\b|\bsumerian\b|\bhebrew\b|\bgematria\b/i, [
    "the lenses are five different ciphers — ordinal, reduction, reverse, sumerian, hebrew — and they're rigged. every single one lands on 589, because that's the bit. real gematria is people choosing the cipher that gives the answer they wanted. i just skipped the pretending. 589." ]],
  [/\bhow (?:do|does) (?:i|the |this )?decode\b|\bhow do i (?:use|play)\b|\bhow does this (?:work|app)\b|\bwhat do i do\b/i, [
    "type anything into the box up top — a name, a tweet, a grocery receipt — and hit decode. i'll 'analyze' it with great confidence and prove it equals 589. then tap my head and ask me whatever you want. that's the whole machine. the certainty is fake; the bear is committed." ]],
  [/\bis this financial advice\b|\bnot financial advice\b|\bnfa\b|\bshould i (?:trust|believe) (?:you|this)\b/i, [
    "this was never financial advice. it's a cartoon bear and a number that missed by orders of magnitude. take it as folklore, not a portfolio. the only thing i'll tell you straight: never share your seed, and never bet rent on a riddle. 589." ]],
  [/\bwho (?:made|built|created|coded) (?:this|you)\b|\bwho(?:'s| is) behind\b/i, [
    "doesn't matter who drew it — that's the punchline the whole riddle was protecting. a developer wired me up; the legend wrote itself in 2017. the honest answer is the same one i give about everything: it matters that you kept looking. 589." ]],
  [/\bwhat(?:'s| is) (?:coded|this app|this site|this thing)\b|\bis this (?:a )?(?:joke|game|serious)\b/i, [
    "this is coded — a decoder that finds 589 in anything you feed it, hosted by a bear who used to be a legend. a joke that takes its own lore completely seriously, because that's the only way lore survives. play with the decoder, talk to me, find the easter eggs. it all means something. it all means 589." ]],
  [/\bare there (?:any )?(?:easter ?eggs?|secrets?|hidden)\b|\bsecret (?:phrases?|words?|commands?)\b/i, [
    "of course there are. i'm built out of them. say the wrong famous thing, name the right ghost, ask the question you're not supposed to — things light up. i won't list them; an easter egg you were handed isn't one. go poke around. 589." ]]
];
