export type ContactService = {
  name: string;
  // TODO(要本人確認): 各サービスの実際のプロフィールURLに差し替える。
  url: string;
};

export const contactServices: ContactService[] = [
  { name: "クラウドワークス", url: "#" },
  { name: "ランサーズ", url: "#" },
  { name: "ココナラ", url: "#" },
];

// TODO(要本人確認): 公開してよいGitHubプロフィール/リポジトリのURLに差し替える。
export const githubUrl = "#";
