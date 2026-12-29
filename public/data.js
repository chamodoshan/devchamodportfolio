// The apps shown on the home page. Each one gets its own full-screen scene.
// To add an app, copy an entry and edit it. 3 to 6 features work best.
//   status:   "Coming soon" or "Available"
//   color:    background of the scene (white text must be readable on it)
//   screen:   a plain app screenshot, 660 px wide, without a phone frame
//   chips:    two short facts that float beside the phone
window.APPS = [
  {
    name: "SimpleDiet",
    tagline: "Your food and skincare, turned into one clear label.",
    status: "Coming soon",
    icon: "/assets/simplediet/icon.png",
    page: "/simplediet",
    color: "#07776D",
    colorDeep: "#04443F",
    features: [
      {
        title: "Check before you buy",
        text: "Scan a product in the shop and see at a glance if it’s high in fat, sugars or salt.",
        screen: "/assets/simplediet/screens/quick-check.jpg",
        alt: "Quick Check marks a hazelnut spread as high in fat and sugars and low in salt",
        chips: ["Sugars: high", "Salt: low"],
      },
      {
        title: "Add it with a photo",
        text: "Take a picture of the label. The values are filled in for you to check.",
        screen: "/assets/simplediet/screens/photo.jpg",
        alt: "Review screen for instant ramen added from a photo of its label",
        chips: ["Read on your device", "You check the values"],
      },
      {
        title: "See your week as one label",
        text: "Everything you log adds up to a nutrition label of your own.",
        screen: "/assets/simplediet/screens/label.jpg",
        alt: "A nutrition label showing one week of food as a daily average",
        chips: ["Sodium: 66%", "Protein: 74%"],
      },
      {
        title: "Know what’s on your skin",
        text: "Creams, soaps and shampoos become one ingredient list, with the ones to know about flagged.",
        screen: "/assets/simplediet/screens/skin.jpg",
        alt: "A combined skincare ingredient list with flagged ingredients in orange",
        chips: ["17 ingredients", "6 flagged"],
      },
      {
        title: "Keep it to yourself",
        text: "No account needed, no ads and no tracking. Your data stays yours.",
        screen: "/assets/simplediet/screens/private.jpg",
        alt: "Account screen showing the app works without signing in",
        chips: ["No account needed", "No ads"],
      },
    ],
  },
];
