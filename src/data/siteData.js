import postsData from './posts.json';

export const siteInfo = {
  name: "عدسة",
  description: "مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.",
  email: "hello@adasah.com",
  social: {
    twitter: "https://twitter.com/adasah",
    github: "https://github.com/adasah",
    linkedin: "https://linkedin.com/company/adasah",
    youtube: "https://youtube.com/@adasah"
  }
};

export const categories = [
  { name: "إضاءة", count: 4, color: "emerald" },
  { name: "بورتريه", count: 6, color: "purple" },
  { name: "مناظر طبيعية", count: 4, color: "blue" },
  { name: "تقنيات", count: 9, color: "orange" },
  { name: "معدات", count: 5, color: "emerald" }
];

export const posts = postsData.posts;
