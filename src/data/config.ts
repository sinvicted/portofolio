const config = {
  title: "Panji Cahya Sumirat | AI Student & Developer",
  description: {
    long: "Panji Cahya Sumirat, an Artificial Intelligence student at BINUS University. Projects include GarbageScan, PlasticScan, and Biloop.",
    short:
      "Portfolio of Panji Cahya Sumirat, an AI student at BINUS University building machine learning and deep learning projects.",
  },
  keywords: [
    "Panji Cahya Sumirat",
    "portfolio",
    "artificial intelligence",
    "machine learning",
    "deep learning",
    "data science",
    "BINUS University",
    "GarbageScan",
    "PlasticScan",
    "Biloop",
    "Python",
    "TensorFlow",
    "Next.js",
  ],
  author: "Panji Cahya Sumirat",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "AI Student & Machine Learning Developer",
  email: "panjicahyas07@gmail.com",
  site: "https://GANTI-NAMA.vercel.app",

  // for github stars button
  githubUsername: "sinvicted",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/panji-cahya-s-326141316/",
    instagram: "https://www.instagram.com/panjicahyas_/",
    facebook: "",
    github: "https://github.com/sinvicted",
  },
};
export { config };
