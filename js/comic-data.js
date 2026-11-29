// The comic, as data, so the team can edit words without touching layout.
// Captions sit above (before) or below (after) a panel. Overlays sit on the art:
//   x, y, w are percentages of the panel; tail points the bubble toward the speaker.
//   kind: "say" (a person speaks), "voice" (Linda's recorded voice, from the lantern),
//         "text" (a phone message), "feature" (what the lantern is doing).
window.COMIC = {
  cast: {
    img: "img/comic/cast.webp",
    alt: "The cast standing in a row: Linda, the lantern, Alex, Rose, Sam and Jordan.",
    people: [
      { name: "Linda", note: "61, Alex’s mum. Knows everything about his care.", x: 9 },
      { name: "The lantern", note: "Captures Linda’s know-how. Guides whoever steps in.", x: 23, lantern: true },
      { name: "Alex", note: "23, autistic, high support needs. Just left school.", x: 37 },
      { name: "Rose", note: "84, Linda’s mother. Her health is slipping.", x: 54 },
      { name: "Sam", note: "28, Alex’s brother. Wants to help, never has alone.", x: 73 },
      { name: "Jordan", note: "Support worker at Alex’s new home.", x: 91 }
    ]
  },
  chapters: [
    {
      n: 1, title: "The cliff",
      panels: [
        { img: "p01", wide: true, alt: "Linda waits at the school gate as Alex walks out on his last day.",
          before: ["Alex is 23. Today his school days end."],
          after: ["Tomorrow, Linda becomes his teacher, therapist and timetable."] },
        { img: "p02", alt: "Alex points at the speaker for the same song; Linda gets up again, tea gone cold.",
          before: ["Same song. Again. That’s how Alex likes it."],
          after: ["Linda gets up for the twelfth time this hour."] }
      ]
    },
    {
      n: 2, title: "Two people, one head",
      panels: [
        { img: "p03", alt: "Linda stands in the hallway between Alex waiting with a towel and Rose sorting her pills.",
          before: ["Then Linda’s mother, Rose, falls ill."],
          after: ["Bath time for one. Pills for the other. One Linda."] },
        { img: "p04", alt: "Late at night, Linda sits alone at the kitchen table covered in notes.",
          after: ["“How they both like things done lives in one place: my head.”"], quote: true }
      ]
    },
    {
      n: 3, title: "Saying it out loud",
      panels: [
        { img: "p05", alt: "Linda presses the record button on the lantern in the bathroom while Alex watches.",
          before: ["The lantern arrives. Linda sets it in the bathroom and talks."],
          overlays: [
            { kind: "say", who: "Linda", text: "Blue towel first, always. If he hums low, give him a minute.", x: 30, y: 4, w: 40, tail: "bl" },
            { kind: "feature", text: "Lid open: it’s learning", x: 1, y: 60 },
            { kind: "feature", text: "Record button: press, talk, done", x: 1, y: 70 }
          ] },
        { img: "p06", alt: "Alex taps the top of the lantern; Linda rests in her armchair with tea.",
          before: ["Alex taps the top for “again”. The playlist keeps going without her."],
          after: ["Linda sits down with her tea. The first time in weeks."],
          overlays: [ { kind: "feature", text: "Tap the top: again, or next", x: 24, y: 86 } ] },
        { img: "p07", square: true, alt: "Alex pulls on his green hoodie by himself while the lantern projects a picture of a T-shirt onto the wall; Linda walks past the doorway with laundry.",
          before: ["Some routines Alex can run on his own. He taps the lantern, and Mum’s voice walks him through getting dressed."],
          after: ["Linda gets on with her day."],
          overlays: [
            { kind: "voice", who: "Linda’s voice", text: "T-shirt on? Now your green hoodie.", x: 50, y: 4, w: 36, tail: "br" },
            { kind: "feature", text: "Projects the next step", x: 56, y: 90 }
          ] },
        { img: "p08", wide: true, alt: "In Rose’s room the lantern lights her pills, while next door Linda helps Alex.",
          before: ["Linda turns the dial to Rose. The lantern turns to her pill shelf…"],
          after: ["…so Linda can stay with Alex. One carer, two rooms."],
          overlays: [
            { kind: "feature", text: "Person dial: set to Rose", x: 30, y: 5 },
            { kind: "feature", text: "Projector lights the next step", x: 30, y: 15 }
          ] }
      ]
    },
    {
      n: 4, title: "The phone call",
      panels: [
        { img: "p09", wide: true, alt: "At night paramedics wheel Linda to an ambulance; Rose watches from the door, Alex from a window.",
          before: ["Then one night, Linda falls."] },
        { img: "p10", alt: "Sam stops work, phone to his ear, shocked.",
          overlays: [ { kind: "say", who: "Sam", text: "Mum’s in hospital? I’m coming.", x: 58, y: 5, w: 36, tail: "bl" } ],
          after: ["Sam has never done bath time."] },
        { img: "p11", alt: "Sam stands in the bathroom doorway holding the lantern; Alex is overwhelmed, hands over his ears.",
          overlays: [ { kind: "say", who: "Sam", text: "I’ve never done this.", x: 30, y: 5, w: 28, tail: "bl" } ],
          after: ["Alex’s routine is breaking. So is he."] }
      ]
    },
    {
      n: 5, title: "Mum’s voice in the room",
      panels: [
        { img: "p12", alt: "The lantern on its bathroom dock projects light onto the blue towel; Sam listens, moved, and Alex looks.",
          before: ["Sam sets the lantern on the bathroom dock."],
          overlays: [
            { kind: "voice", who: "Linda’s voice", text: "Blue towel first, always.", x: 54, y: 4, w: 40, tail: "br" },
            { kind: "feature", text: "Docked: it knows it’s the bathroom", x: 58, y: 88 }
          ] },
        { img: "p13", alt: "Alex sits calmly with a towel round his shoulders while Sam waits nearby.",
          overlays: [
            { kind: "voice", who: "Linda’s voice", text: "If he hums low, give him a minute.", x: 50, y: 4, w: 44, tail: "bl" },
            { kind: "feature", text: "Amber light: a person stays", x: 44, y: 62 }
          ],
          after: ["Sam waits. Alex settles."] },
        { img: "p14", square: true, alt: "In hospital, Linda cries with relief at a photo of her sons on her phone.",
          before: ["In hospital, a photo arrives."],
          overlays: [ { kind: "text", who: "Sam", text: "We did it, Mum.", photo: "img/comic/p14-photo.webp", photoAlt: "Sam’s selfie with Alex after bath time, both smiling, Alex wrapped in a blue towel.", x: 58, y: 6, w: 38 } ] }
      ]
    },
    {
      n: 6, title: "Passing the lantern",
      panels: [
        { img: "p15", wide: true, alt: "A year later, Alex hands the lantern to Jordan outside his new home while Sam carries a box.",
          before: ["A year later, Alex moves into supported living."],
          after: ["He carries the lantern in himself, and hands it over."] },
        { img: "p16", alt: "Jordan listens to the lantern in the kitchen while Alex eats breakfast and Linda watches from the door.",
          overlays: [ { kind: "voice", who: "Linda’s voice", text: "He likes the blue towel first.", x: 28, y: 40, w: 32, tail: "bl" } ],
          after: ["Jordan learns in a week what took Linda twenty-three years.", "Linda’s care goes with him."] }
      ]
    }
  ]
};
