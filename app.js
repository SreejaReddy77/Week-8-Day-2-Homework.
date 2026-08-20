var authors = {
  Brianna: {
    name: "Brianna",
    level: "Novice",
    bio: "Food enthusiast. Love to cook and experiment. Into only organic, fat free, sugar free stuffs!",
  },

  LINH: {
    name: "LINH",
    level: "Newcomer",
    bio: "Love food! Grew up with meat and potatoes. Recently venture outside my comfort zone. Loving everything I have been eating so far. Thai is my favorite at this time.",
  },

  "CATHERINE LEONARDO": {
    name: "CATHERINE LEONARDO",
    level: "Mentor",
    bio: "I have to say I never was the adventurous type until 2 years ago. My boyfriend, who is of Japanese background, exposed me to other cultural food and I have never look back since!",
  },

  KALI: {
    name: "KALI",
    level: "Novice",
    bio: "Food is my passion. So is cooking. I love to experiment and try new things. I have to admit I'm a food whore! Invite me over for dinner and I'll be there!",
  },
};

new Vue({
  el: "#app",

  data: {
    profileImage: "profile.png",

    selectedAuthor: null,
  },

  methods: {
    showAuthor: function (authorName) {
      this.selectedAuthor = authors[authorName];
    },

    closeAuthor: function () {
      this.selectedAuthor = null;
    },
  },
});
