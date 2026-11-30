/*
  ============================================================
  EDIT THIS FILE TO CHANGE THE TREATS ON YOUR WEBSITE
  ============================================================

  HOW TO ADD A PHOTO TO A TREAT
  1. Pick your photo. A JPG around 1000 pixels wide is perfect.
  2. Upload it to your main folder (the same place as index.html).
  3. Below, add a photo line to the treat, for example:  photo: "cookies.jpg",
     Until a photo is added, a cupcake icon shows in its place.

  HOW TO ADD A NEW TREAT
  Copy one whole treat below (from the { to the },) and paste it under the last one.
  Change the name and description. Keep the quote marks and commas.

  HOW TO HIDE A TREAT (for example when you are out of season)
  Change   show: true   to   show: false   . Change it back to show it again.

  HOW TO REMOVE A TREAT
  Delete that whole treat, from the { to the },

  Photo tips: use bright light, a plain background and a close-up of the treat.
  Only list treats you are allowed to sell under your state's cottage food rules.
*/

const TREATS = [
  { show: true, name: "Spooky Chocolate Pretzels", photo: "spooky-pretzels.jpg", alt: "Chocolate covered pretzels with white drizzle and candy eyes", description: "Crunchy pretzels dipped in chocolate with a playful seasonal twist." },
  { show: true, name: "Chocolate Strawberries", photo: "spooky-strawberries.jpg", alt: "Chocolate dipped strawberries decorated with candy eyes", description: "Fresh strawberries dipped by hand and decorated for any occasion." },
  { show: true, name: "Chocolate Dipped Oreos", photo: "chocolate-oreos.jpg", alt: "Chocolate covered Oreos with chocolate chips", description: "Dipped in chocolate and finished with sweet toppings." },
  { show: true, name: "Cereal Cookies", photo: "cookies.jpg", alt: "Soft cookies topped with cereal", description: "Soft, chewy cookies with a fun crunchy twist on top." },
  { show: true, name: "Dipped Cookies", photo: "dipped-cookies.jpg", alt: "Cookies dipped in white chocolate with sprinkles", description: "Half dipped and decorated. Perfect for gifts and celebrations." },
  { show: true, name: "Chocolate Dipped Bites", photo: "truffles.jpg", alt: "Chocolate dipped bites topped with chopped nuts", description: "Rich chocolate-covered bites with a crunchy topping." },
  { show: true, name: "Chocolate Pecan Toffee", photo: "toffee.jpg", alt: "Chocolate and pecan toffee", description: "Crisp, buttery, chocolatey and topped with pecans." }
];
