// Adventure-mode guided story
// Extracted verbatim from the original CODED single-file app.

export const BG_ADV = [
    "you said the word. the puzzle opens. i'll walk you through the whole legend — the bear, the riddles, the number, the men behind the curtain. say 'next' to keep going; ask me a real question any time and we step out. tick… tick…",
    "chapter one — the bear. 2017. a jester-crowned cartoon bear starts posting comic riddles on the ripple subreddit. no text, no calls — just images dense with chess pieces and flags. within weeks, thousands of followers and one job: decode me. keep going.",
    "chapter two — the method. every riddle got 'solved' after the news already broke. a moneygram hint here, a ripple deal there, always read backwards into the drawing. that's not prophecy — it's the most flattering kind of pattern-matching. but oh, it felt like prophecy. next.",
    "chapter three — the castle. a knight at the gate, a king with a cracked crown, the bear watching from the wall. the army crowned the knight 'garlinghouse' and the broken king 'the old financial system.' schwartz once posted a castle of his own and everyone gasped. nobody confirmed a thing. that's the design. keep walking.",
    "chapter four — the numbers. 1-2-3 in the handle. 5-8-9 in the ink. one became my name. the other became a religion. say the word and i'll tell you how a wrong number got worshipped.",
    "chapter five — five eighty-nine. read as '$589 xrp by the end of 2018.' that december xrp closed near thirty cents. the prediction didn't just miss, it cratered. and then something strange happened: the failure refused to die. next.",
    "chapter six — the afterlife of a failed call. they reread 589 as a 5-8-9 staircase, an empty currency-code slot, the exact number of accounts brad follows, the bulbs in a times square sign. a forged simpsons clip 'proved' it. a bear avatar 'confirmed' it. a wrong number became a flag you wave to find your own people. almost there.",
    "last chapter — the bear behind the bear. is it schwartz? he says 'not true, but plausible' and changes his avatar to a bear. is it garlinghouse? britto? me? the honest answer is the one the riddle was always protecting: it doesn't matter who drew it. it matters that you kept looking. that's what 589 actually is. — we step out now. ask me anything."
  ];

export const BG_ADV_TRIGGER = /\b(?:adventure(?: mode)?|take me deeper|the legend|tell me (?:a |the )?(?:story|legend)|deep ?dive|walk me through|begin the puzzle|initiate)\b/i;

export const BG_ADV_EXIT = /\b(?:stop|exit|quit|leave|enough|done|nevermind|never mind|out|cancel)\b/i;

