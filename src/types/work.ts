export type WorkLink = {
  demo?: string;
  github?: string;
};

export type Work = {
  slug: string;
  name: string;
  tagline: string;
  background: string;
  motivation: string;
  solution: string;
  techStack: string[];
  role: string;
  links: WorkLink;
  /**
   * public/works 配下のスクリーンショット。先頭がカードのメイン画像になり、
   * クリックすると全件をモーダルで前後に切り替えながら閲覧できる。
   * 未設定の場合はプレースホルダーを表示する
   */
  screenshots?: { src: string; alt: string }[];
  /** 今後の展望。設定した作品のみ作品紹介の最後に表示する */
  future?: string;
  /** 制作背景の確度（要事実確認の項目を明示するためのフラグ） */
  needsVerification?: string[];
};

export type OtherWork = {
  slug: string;
  name: string;
  description: string;
  techStack: string[];
  link?: string;
};
