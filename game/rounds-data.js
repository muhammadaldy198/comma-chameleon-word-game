// Ten hand-built rescue rounds. A gap number is the word it follows,
// so gap 2 in "Let's eat Grandma" sits between "eat" and "Grandma".
export const ROUNDS = [
  {
    level: "WARM-UP",
    words: ["Let's", "eat", "Grandma"],
    answer: 2,
    target: "Invite Grandma to join the meal.",
    plain: "Grandma is on the menu.",
    outcomes: {
      1: "You are still serving Grandma for dinner.",
      2: "Grandma gets a chair, not a serving plate."
    },
    lesson: "A comma before a name turns that person into the person being spoken to."
  },
  {
    level: "WARM-UP",
    words: ["I", "love", "cooking", "my", "family", "and", "my", "dog"],
    answer: 3,
    target: "Cooking is your hobby; your family and dog are loved, not cooked.",
    plain: "Your family and dog are ingredients.",
    outcomes: {
      1: "The sentence breaks before the hobby even starts.",
      2: "You love, and then cooking your family begins.",
      3: "Cooking, family, and dog are three separate loves.",
      4: "Your family is still in the cooking pot.",
      5: "Family and dog remain part of the recipe.",
      6: "The dog escapes, but your family does not.",
      7: "Only the dog is separated from the recipe."
    },
    lesson: "The comma separates the activity from the people and pet who follow it."
  },
  {
    level: "GETTING TRICKY",
    words: ["After", "eating", "the", "dog", "slept"],
    answer: 2,
    target: "The dog ate first, then took a nap.",
    plain: "Someone ate the dog, then slept.",
    outcomes: {
      1: "The opening phrase is cut in half.",
      2: "The dog finishes dinner and naps in peace.",
      3: "The dog is still the thing that was eaten.",
      4: "The dog is eaten before anyone sleeps."
    },
    lesson: "A comma closes the opening action and gives the dog its own clause."
  },
  {
    level: "GETTING TRICKY",
    words: ["Most", "of", "the", "time", "travelers", "worry", "about", "luggage"],
    answer: 4,
    target: "Usually, travelers worry about their luggage.",
    plain: "Most time travelers are worried about luggage.",
    outcomes: {
      1: "Most is stranded from the rest of the phrase.",
      2: "The time travelers survive the comma.",
      3: "The time travelers are still travelling through time.",
      4: "Time becomes the frequency, not a vehicle.",
      5: "The time travelers worry, with extra punctuation.",
      6: "The time travelers and their luggage remain.",
      7: "Only the luggage is separated from the worry."
    },
    lesson: "After “time,” the travelers stop travelling through it."
  },
  {
    level: "MEANING FLIP",
    words: ["Stop", "clubbing", "baby", "seals"],
    answer: 2,
    target: "Speak to the baby seals and tell them to stop clubbing.",
    plain: "Tell someone to stop clubbing baby seals.",
    outcomes: {
      1: "The command breaks before the action.",
      2: "The baby seals are now the ones being told off.",
      3: "The seals are still the target of the clubbing."
    },
    lesson: "A comma can turn the victims into the audience."
  },
  {
    level: "MEANING FLIP",
    words: ["No", "price", "is", "too", "high"],
    answer: 1,
    target: "Reject the price: it really is too high.",
    plain: "Every price is acceptable, however high.",
    outcomes: {
      1: "No. The price is too high.",
      2: "No price, apparently, is too high.",
      3: "The bargain-hunter meaning survives.",
      4: "The price can still climb forever."
    },
    lesson: "One comma turns “no price” into a firm refusal."
  },
  {
    level: "SHARP EYE",
    words: ["The", "old", "men", "and", "women", "left"],
    answer: 3,
    target: "Only the men are old; the women may be any age.",
    plain: "Both the men and the women are old.",
    outcomes: {
      1: "The group is split before anyone is described.",
      2: "The old men and women still leave together.",
      3: "Old belongs to the men alone.",
      4: "The women are separated, but old still covers both.",
      5: "Everyone is still old; only the leaving is separated."
    },
    lesson: "The comma stops “old” from reaching across “and” to the women."
  },
  {
    level: "SHARP EYE",
    words: ["The", "French", "history", "teacher", "arrived"],
    answer: 2,
    target: "The teacher is French and teaches history.",
    plain: "The teacher teaches French history.",
    outcomes: {
      1: "The teacher is separated from the description.",
      2: "French describes the teacher, not the subject.",
      3: "French history is still the subject being taught.",
      4: "The subject remains French history."
    },
    lesson: "The comma decides whether French belongs to the person or the lesson."
  },
  {
    level: "FINAL STRETCH",
    words: ["The", "sign", "said", "slow", "children", "playing"],
    answer: 4,
    target: "Warn drivers to slow down because children are playing.",
    plain: "The sign describes slow children who are playing.",
    outcomes: {
      1: "The sign is cut off from what it said.",
      2: "The slow children are still playing.",
      3: "The sign speaks, but the children stay slow.",
      4: "Slow becomes the instruction; children become the reason.",
      5: "The children are separated from their playing."
    },
    lesson: "A comma turns “slow” from a description into an order."
  },
  {
    level: "FINAL BOSS",
    words: ["We", "are", "going", "to", "learn", "to", "cut", "and", "paste", "kids"],
    answer: 9,
    target: "Teach the kids how to cut and paste.",
    plain: "The kids are about to be cut and pasted.",
    outcomes: {
      1: "The lesson collapses at the first word.",
      2: "The kids are still craft supplies.",
      3: "The kids remain part of the craft project.",
      4: "Nobody has rescued the kids yet.",
      5: "Learning stops; the kids stay in danger.",
      6: "The kids are still waiting to be pasted.",
      7: "Cutting is separated, but pasting kids continues.",
      8: "The kids are still the final craft material.",
      9: "The kids become the students, not the supplies."
    },
    lesson: "A comma before “kids” makes them the audience for the lesson."
  }
];
