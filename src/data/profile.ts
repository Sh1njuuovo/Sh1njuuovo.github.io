type Link = { name: string; url: string };
type Project = Link & { description: string };

interface Profile {
  name: string;
  role: string;
  avatar: string;
  epigraph: string;
  interests: string[];
  topics: string[];
  education: { years: string; school: string }[];
  socials: Link[];
  projects?: Project[];
  bookmarks: Link[];
}

export const profile: Profile = {
  name: 'Shinjuu',
  role: "Master's student / AI",
  avatar: '/assets/img/avatar.jpg',
  epigraph: '「巡り合って 愛し合って 無になって」——「なぜ 恋をして来なかったんだろう？」by 櫻坂46',
  interests: ['櫻坂46', 'ずっと真夜中でいいのに。'],
  topics: ['大模型', '推荐系统'],
  education: [
    { years: '2019–2022', school: 'Xuzhou No.1 Middle School' },
    { years: '2022–2026', school: 'Hohai University' },
    { years: '2026–now', school: 'University of Science and Technology of China' },
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com/Sh1njuuovo' },
    { name: 'RSS', url: '/rss.xml' },
  ],
  projects: [],
  bookmarks: [
    { name: 'LeetCode Hot 100', url: 'https://leetcode.cn/studyplan/top-100-liked/' },
    { name: 'arXiv', url: 'https://arxiv.org/' },
    { name: 'OpenReview', url: 'https://openreview.net/' },
    { name: 'ChatGPT', url: 'https://chatgpt.com/' },
  ],
};
