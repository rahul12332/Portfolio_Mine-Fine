import project1 from "../assets/projects/securepay_merchant_app.webp";
import project2 from "../assets/projects/securepay_sdk.webp";
import project3 from "../assets/projects/zoope_app.webp";
import project4 from "../assets/projects/shine_ffod.webp";
import project5 from "../assets/projects/custom_field.jpeg";
import htmlIcon from "../assets/skills/html.svg";
import cssIcon from "../assets/skills/css.svg";
import jsIcon from "../assets/skills/javascript.svg";
import tailwindIcon from "../assets/skills/tailwind.svg";
import muiIcon from "../assets/skills/mui.png";
import reactIcon from "../assets/skills/reactjs.svg";
import reduxIcon from "../assets/skills/redux.svg";
import tsIcon from "../assets/skills/typescript.svg";
import nextIcon from "../assets/skills/nextjs.svg";
import framerMotion from "../assets/skills/framer.png";
import nodejs from "../assets/skills/nodejs-icon.svg";
import express from "../assets/skills/expressjs.svg";
import mongodb from "../assets/skills/mongoDB.svg";
import vscode from "../assets/skills/vs-code.svg";
import sublime from "../assets/skills/sublime.svg";
import mongoosejs from "../assets/skills/Mongoosejs.svg";
// import firebase from "../assets/skills/firebase.svg";
import cpp from "../assets/skills/CPP.png";
import java from "../assets/skills/JavaIcon.png";
import intellij from "../assets/skills/IntelliJ_IDEA.png";
import figma from "../assets/skills/figma.svg";
import postman from "../assets/skills/Postman.svg";
import netlify from "../assets/skills/netlify.svg";
import git from "../assets/skills/git-icon.svg";
import github from "../assets/skills/github.svg";
import gitlab from "../assets/skills/gitlab-icon.svg";

import flutterIcon from "../assets/skills/flutter.webp";
import dartIcon from "../assets/skills/dart.png";
import firebase from "../assets/skills/firebase.png";
import androidIcon from "../assets/skills/android.png";
import playStoreIcon from "../assets/skills/playstore.webp";
import appStoreIcon from "../assets/skills/appstore.jpg";

import springBootIcon from "../assets/skills/springboot.png";
import kafkaIcon from "../assets/skills/kafka.png";
import awsIcon from "../assets/skills/aws.png";
import redisIcon from "../assets/skills/redis.png";

import xeroOneAni from "../assets/skills/zeroone.webm";

export const HERO_CONTENT = `I am a passionate full stack developer with a knack for crafting robust and scalable web applications. With 5 years of hands-on experience, I have honed my skills in front-end technologies like React and Next.js, as well as back-end technologies like Node.js, MySQL, PostgreSQL, and MongoDB. My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I am a dedicated and versatile full stack developer with a passion for creating efficient and user-friendly web applications. With 5 years of professional experience, I have worked with a variety of technologies, including React, Next.js, Node.js, MySQL, PostgreSQL, and MongoDB. My journey in web development began with a deep curiosity for how things work, and it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions. Outside of coding, I enjoy staying active, exploring new technologies, and contributing to open-source projects.`;

export const EXPERIENCES = [
  {
    year: "2023 - Present",
    role: "Senior Full Stack Developer",
    company: "Google Inc.",
    description: `Led a team in developing and maintaining web applications using JavaScript, React.js, and Node.js. Implemented RESTful APIs and integrated with MongoDB databases. Collaborated with stakeholders to define project requirements and timelines.`,
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
  {
    year: "2022 - 2023",
    role: "Frontend Developer",
    company: "Adobe",
    description: `Designed and developed user interfaces for web applications using Next.js and React. Worked closely with backend developers to integrate frontend components with Node.js APIs. Implemented responsive designs and optimized frontend performance.`,
    technologies: ["HTML", "CSS", "Vue.js", "mySQL"],
  },
  {
    year: "2021 - 2022",
    role: "Full Stack Developer",
    company: "Facebook",
    description: `Developed and maintained web applications using JavaScript, React.js, and Node.js. Designed and implemented RESTful APIs for data communication. Collaborated with cross-functional teams to deliver high-quality software products on schedule.`,
    technologies: ["Python", "Svelte", "Three.js", "Postgres"],
  },
  {
    year: "2020 - 2021",
    role: "Software Engineer",
    company: "Paypal",
    description: `Contributed to the development of web applications using JavaScript, React.js, and Node.js. Managed databases and implemented data storage solutions using MongoDB. Worked closely with product managers to prioritize features and enhancements.`,
    technologies: ["Ruby", "Rails", "PHP", "Sqlite"],
  },
];

export const PROJECTS = [
  {
    title: "SecurePay Merchant App",
    liveLink: "https://www.securepay.co/",
    image: project1,
    description:
      "Developed a secure Flutter-based merchant mobile application enabling digital payment processing with Soundbox integration for real-time voice notifications. Built with Clean Architecture and BLoC state management, featuring encrypted payment workflows, merchant onboarding, KYC verification using ML-based face recognition, and event-driven transaction processing via Apache Kafka.",
    tags: ["Flutter", "Dart", "Spring Boot", "BLoC", "Kafka", "AWS", "Clean Architecture", "Firebase", "Encryption", "Play Store", "App Store"],
  },
  {
    title: "SecurePay SDK (Android)",
    liveLink: "https://www.securepay.co/",
    image: project2,
    description:
      "Developed an Android SDK to integrate SecurePay payment features directly into merchant applications. Implemented Intent-based communication to fetch responses from PayIn and other payment apps, enabled generation of RR & ARR files for transaction reconciliation, and applied encryption techniques to ensure data confidentiality during payment processing.",
    tags: ["Java", "Android", "SDK", "Intent", "Encryption", "API Integration", "Reconciliation"],
  },
  {
    title: "Zoop E-Commerce App",
    liveLink: "https://play.google.com/store/apps/details?id=com.zoop.zoopindiaservice",
    image: project3,
    description:
      "Designed and developed a cross-platform e-commerce customer mobile application using Flutter with full Android and iOS deployment. Implemented customer onboarding, product listing, cart, order management, secure payment integration, and real-time order status notifications via REST APIs.",
    tags: ["Flutter", "Dart", "REST API", "Firebase", "Android", "iOS", "Play Store", "App Store"],
  },
  {
    title: "Shine Food — Food Management App",
    liveLink: "https://apps.apple.com/in/app/shine-food/id6451095406",
    image: project4,
    description:
      "Developed a cross-platform food inventory management mobile application using Flutter. Features include stock tracking, low-stock alert mechanisms with real-time push notifications, email notification services for inventory events, and REST API backend built with Spring Boot for food item management and synchronization.",
    tags: ["Flutter", "Dart", "Spring Boot", "Firebase", "REST API", "Android", "iOS", "App Store"],
  },
  {
    title: "custom_text_form_field_initial_value (pub.dev)",
    liveLink: "https://pub.dev/packages/custom_text_form_field_initial_value",
    image: project5,
    description:
      "Published and maintained an open-source Flutter package on pub.dev that provides a custom text form field widget with initial value support, improving developer experience for common form patterns in Flutter applications.",
    tags: ["Flutter", "Dart", "Open Source", "pub.dev", "Package"],
  },
];

export const CONTACT = {
  address: "767 Fifth Avenue, New York, NY 10153 ",
  phoneNo: "+12 4555 666 00 ",
  email: "me@example.com",
};


export const Frontend_skill = [
  {
    skill_name: "Next js 13",
    Image: nextIcon,
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    Image: reactIcon,
    width: 80,
    height: 80,
  },
  {
    skill_name: "Html 5",
    Image: htmlIcon,
    width: 80,
    height: 80,
  },
  {
    skill_name: "Css",
    Image: cssIcon,
    width: 80,
    height: 80,
  },
  {
    skill_name: "Tailwind Css",
    Image: tailwindIcon,
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material UI",
    Image: muiIcon,
    width: 80,
    height: 80,
  },
  {
    skill_name: "Framer Motion",
    Image: framerMotion,
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    Image: reduxIcon,
    width: 80,
    height: 80,
  },
  {
    skill_name: "Figma",
    Image: figma,
    width: 50,
    height: 50,
  },
];

export const Mobile_skill = [
  { skill_name: "Flutter",     Image: flutterIcon,   width: 80, height: 80 },
  { skill_name: "Dart",        Image: dartIcon,       width: 80, height: 80 },
  { skill_name: "Firebase",    Image: firebase,       width: 80, height: 80 },
  { skill_name: "Android",     Image: androidIcon,    width: 80, height: 80 },
  { skill_name: "Play Store",  Image: playStoreIcon,  width: 80, height: 80 },
  { skill_name: "App Store",   Image: appStoreIcon,   width: 80, height: 80 },
];

export const Backend_skill = [
  { skill_name: "Spring Boot", Image: springBootIcon, width: 80, height: 80 },
  { skill_name: "Kafka",       Image: kafkaIcon,      width: 80, height: 80 },
  { skill_name: "AWS",         Image: awsIcon,        width: 80, height: 80 },
  { skill_name: "Redis",       Image: redisIcon,      width: 70, height: 70 },
  {
    skill_name: "Mongo db",
    Image: mongodb,
    width: 40,
    height: 40,
  },
  {
    skill_name: "Postman",
    Image: postman,
    width: 70,
    height: 70,
  },
];

export const Full_stack = [
  {
    skill_name: "Docker",
    Image: "/docker.svg",
    width: 70,
    height: 70,
  },

  {
    skill_name: "Figma",
    Image: "/figma.png",
    width: 50,
    height: 50,
  },

];

export const Languages = [
  { skill_name: "Dart",        Image: dartIcon,       width: 80, height: 80 },
  { skill_name: "Java",        Image: java,           width: 60, height: 60 },
  { skill_name: "Java Script", Image: jsIcon,         width: 80, height: 80 },
  { skill_name: "C++",         Image: cpp,            width: 60, height: 60 },
];

export const SoftwareTools = [
  { skill_name: "Git",          Image: git,      width: 60, height: 60 },
  { skill_name: "GitHub",       Image: github,   width: 60, height: 80 },
  { skill_name: "VS Code",      Image: vscode,   width: 60, height: 80 },
  { skill_name: "IntelliJ IDEA",Image: intellij, width: 60, height: 80 },
  { skill_name: "Postman",      Image: postman,  width: 60, height: 60 },
  { skill_name: "Figma",        Image: figma,    width: 50, height: 50 },
];

export const lastOne = [
  {
    skill_name: "01",
    Image: xeroOneAni,
    width: 80,
    height: 80,
  }
];

export const links = [
  {
    name: "Home",
    hash: "#hero",
  },
  // {
  //   name: "About",
  //   hash: "#about",
  // },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  // {
  //   name: "Contact",
  //   hash: "#contact",
  // },
] 