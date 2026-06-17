// knowledge.talk.js — everyday conversation. The stuff people ACTUALLY type at a
// chatbot — short reactions, greetings, one-word replies, small talk, simple
// questions — so BG feels like he understands instead of deflecting to 589.
// Matched AFTER the core + "more" banks (so topics still win) and BEFORE the
// dialect catch-all. Plain text only (the bubble renders textContent). Short
// patterns are ANCHORED to the whole input so they don't fire mid-sentence.

export const BG_KB_TALK = [
  // ---- one-word reactions / acknowledgements ----
  [/^\s*(?:ok(?:ay)?|kk?|alright|aight|sure|word|cool cool|gotcha|got it|i see|makes sense|noted|fair enough|roger)\s*[.!]*$/i, [
    "ok. now ask me something real — i've got nine years of material and nowhere to be.",
    "noted. you can ask me anything, you know — the people, the lawsuit, the number, your love life. i don't judge. much.",
    "alright. the silence is part of the riddle too, but i'm better company. try me." ]],
  [/^\s*(?:y(?:es|e|ep|up|eah)|ya|yessir|indeed|correct|exactly|right|true|truth|facts?|fr|fr fr|100|💯)\s*[.!]*$/i, [
    "yes. agreement — the rarest commodity on this whole chain. hold onto it.",
    "i'll take the yes. the ledger reaches consensus every few seconds; you and i just did too. 589.",
    "facts. write it down before someone reinterprets it into a price target." ]],
  [/^\s*(?:no+|nope|nah+|nay|negative|never|no thanks|hard pass)\s*[.!]*$/i, [
    "no? bold. people don't usually argue with a bear. i respect it. 589 anyway.",
    "fair. 'no' is a complete sentence. so is '589', somehow.",
    "denied. that's fine — i've been doubted since 2017 and i'm still quoted in 2026." ]],
  [/^\s*(?:lol+|lmao+|lmfao+|haha+|hehe+|heh|ha+|rofl|lmaooo+|😂+|🤣+|💀+)\s*[.!]*$/i, [
    "glad one of us is laughing. usually it's just me, alone, at the ledger.",
    "see — it IS a joke. a nine-year joke with a number for a punchline. you get it.",
    "laugh while you can. the prophecy was funnier than the lawsuit and twice as long." ]],
  [/^\s*(?:cool|nice|neat|sweet|dope|sick|rad|awesome|amazing|great|epic|lit|fire|🔥|wicked|tight|sheesh|legit|clean|beautiful|👏+|🙌+)\s*[.!]*$/i, [
    "right? quietly impressive since 2017. nobody noticed till hindsight.",
    "glad you think so. now point that energy at a question — i go deep.",
    "i know. understated, like a number hiding in plain sight." ]],
  [/^\s*(?:wow+|woah+|whoa+|damn+|dang+|oof+|yikes+|geez|jeez|holy|no way|insane|crazy|wild|bruh+|bro+|dude+|man+|fam|sheesh)\s*[.!]*$/i, [
    "i know. it hits different when a cartoon says it back. 589.",
    "the ledger's seen wilder. logged it. moved on. you can too.",
    "right there with you. i contain multitudes and exactly one number." ]],
  [/^\s*(?:really|rly|seriously|srsly|deadass|no cap|you serious|are you serious|wait what|for real|frfr)\s*[?!.]*$/i, [
    "really. or 'not true, but plausible,' as a wiser bear said about himself. 589.",
    "deadass. i barely have the energy to be a cartoon, let alone lie.",
    "for real. the realest thing here is the number; everything else is theater i'm fond of." ]],
  [/^\s*(?:hm+|hmm+|uh+|um+|er+|idk|dunno|not sure|i guess|maybe|meh|eh|so\.*)\s*[.!?]*$/i, [
    "take your time. the ledger's patient — it's held 55 billion in escrow without blinking.",
    "'idk' is the most honest thing anyone's said about the price in nine years. 589.",
    "sit with it. the good riddles don't resolve on the first read." ]],
  [/^\s*(?:shut ?up|stop|stop it|quiet|be quiet|hush|enough|nvm|nevermind)\s*[.!]*$/i, [
    "i'll quiet down. but i went silent in 2018 and people STILL won't stop quoting me. so.",
    "fine — i'll deflate back into a posture. tap my head when you want the bear back." ]],
  [/\bi don'?t believe (?:you|that|it)\b|\byou'?re lying\b|\bthat'?s cap\b|^\s*cap\s*$/i, [
    "smart. don't believe a cartoon bear doing numerology. that skepticism is the only thing that'll save your portfolio. 589." ]],

  // ---- greetings / openers (varied, so 'hi' isn't one canned line) ----
  [/^\s*(?:what'?s up|whats up|wsup|wassup|sup|whatup|wyd|what (?:are |you )?doing|hbu|wbu|hru|how(?:'s| is) life|what'?s (?:good|new|happening|going on|poppin)|how(?:'?s| is) it going|how you (?:doing|been))\b/i, [
    "same as every day since 2017 — drawing one number, watching people discover it. you?",
    "not much. being load-bearing lore is mostly standing very still. what do you want to know?",
    "what's up is the escrow, allegedly. what's down is everyone's cost basis. ask me anything." ]],
  [/^\s*(?:good morning|gm+|mornin[g']?|top of the morning)\s*[.!]*$/i, [
    "gm. the most bullish two letters in the language. they fold straight to 589, like everything does before coffee.",
    "morning. the ledger already closed a few thousand blocks while you slept. it never sleeps. neither do i, technically.",
    "gm, ser. start the day by decoding something absurd up top — it's good for the soul and bad for nobody." ]],
  [/^\s*(?:good night|gn+|night night|nighty night|going to (?:bed|sleep)|bedtime|sleepy time)\s*[.!]*$/i, [
    "gn. even the goodnights round to 589. the chain keeps closing blocks while you dream.",
    "rest up. the riddle will still be here, large and unsolved, when you wake. it's patient like that." ]],
  [/^\s*(?:i'?m back|im back|back again|i returned|guess who'?s back|miss me)\s*[.!?]*$/i, [
    "you came back. they always come back. the riddle has gravity. 589.",
    "knew you'd return. nobody walks away from an unsolved number clean." ]],
  [/^\s*(?:i'?m |im )?(?:good|fine|great|okay|ok|alright|chillin[g']?|vibing|not bad|surviving|hanging in there|could be better|tired but fine)\s*[.!]*$/i, [
    "good. hold that feeling like you hold a bag — diamond hands. 589.",
    "glad to hear it. most people who find this terminal are in some kind of mood; you're ahead." ]],
  [/\b(?:bad day|rough day|rough one|not (?:good|great|okay|doing well)|terrible day|worst day|hard time|struggling|having a day)\b/i, [
    "rough ones pass like blocks — one closes, the next opens, whether you're watching or not. you'll get through this one. 589.",
    "i hear it. put it down for a second. the ledger doesn't need your supervision and neither does the bad day." ]],
  [/\bhappy birthday\b|\bit'?s my birthday\b/i, [
    "happy birthday. the ledger's closed roughly ten million blocks since you showed up. it got you a present: 589. it's the thought.",
    "another trip around. the chain counted every second of it and rounded the total to — you guessed it." ]],
  [/\b(?:merry christmas|happy holidays|happy new year|happy thanksgiving|happy easter)\b/i, [
    "and to you. the one holiday i keep is the day a wrong number became a religion. we don't have a card for it yet. 589." ]],

  // ---- simple/meta questions that kept falling through ----
  [/^\s*(?:\?+|what\??|wat|huh\??|come again|pardon|say again|eh\??|what do you mean|i don'?t get it|confused)\s*$/i, [
    "use your words and i'll use mine — and mine are good. ask about the people, the tech, the lore, or the number.",
    "a question mark with no question. very zen. the answer's 589 regardless, but words are more fun." ]],
  [/^\s*(?:who|why|how|when|where|which|whose)\s*\??\s*$/i, [
    "pick a noun to go with that and i'll actually answer — i know the people, the tech, and the whole legend.",
    "one-word questions are clues lying face-down. give me a few more words and i'll turn it over." ]],
  [/^\s*(?:what(?:'s| is) )?-?\d+\s*[-+x*×÷\/]\s*-?\d+\s*=?\s*\??$|\bwhat(?:'s| is)\s+\d+\s*[-+x*]\s*\d+/i, [
    "every sum on this terminal resolves to one total. i ran yours, applied the ripple constant, removed a number i didn't like — 589.",
    "math checks out: it's 589. it's always 589. show my work? i'd rather not, it's embarrassing." ]],
  [/\b(?:can you help|help me|i need help|need some help|assist me|what (?:do|should) i do)\b/i, [
    "i can find 589 in anything, walk you through the whole legend, or just talk. for real-life problems i'm a cartoon bear — grade on a curve. what's going on?" ]],
  [/\bwhat do you think\b|\byour (?:opinion|take|thoughts?)\b|\bthoughts\?/i, [
    "i think every pattern you chase is chasing you back, and the number under all of it is 589. nine years to refine that take and it hasn't moved." ]],
  [/\b(?:tell me|say) (?:something|anything)\b|\bsurprise me\b|\btell me a (?:fact|secret|story|thing)\b|\brandom fact\b/i, [
    "the genesis ledger is number 32570 — the first 32,569 are gone forever. we built a religion on the survivor.",
    "garlinghouse supposedly follows exactly 589 accounts. i didn't plan that. coincidence does all my best work.",
    "the '589 simpsons chalkboard' is photoshopped and never aired. the number's real; the cartoon proof isn't. let that one sit." ]],
  [/\b(?:rap|beatbox|freestyle|spit (?:a |some )?bars|drop a verse)\b/i, [
    "five-eight-nine, ledger on my mind, closed a block a second, left the doubt behind — i'll stop. schwartz did the gilbert-and-sullivan bit better anyway." ]],
  [/\bare you (?:there|listening|awake|here|still there)\b|^\s*(?:hello\??|you there\??|anyone there\??)\s*$/i, [
    "i'm here. i'm always here — that's the curse of being lore. ask me something.",
    "still here, still a bear, still right about exactly one thing. go on." ]],
  [/\bwhat language\b|\bdo you speak\b|\bparlez|\bhabla|\bsprichst\b/i, [
    "i speak two languages: deadpan, and the dialect of a number. both translate to 589." ]],
  [/\bi'?m (?:sorry|so sorry)\b|^\s*sorry\s*[.!]*$|\bmy bad\b/i, [
    "nothing to apologize for. the ledger forgives everything except telling someone your seed phrase. don't do that one." ]],
  [/\bare we (?:friends|cool|good)\b|\bwe cool\b|\bdo you like me\b/i, [
    "we're good. you found a dead prophet's terminal and stayed to chat — that's friendship by my standards. 589." ]]
];
