import type { OtherWork, Work } from "@/types/work";

/**
 * 各案件の background / motivation は README・CLAUDE.md 等の一次情報から
 * 確認できる範囲のみを下書きしている。needsVerification に挙げた項目は
 * 推測で埋めていないため、本人確認・トーン調整が必要。
 */
export const works: Work[] = [
  {
    slug: "projectflow-pro",
    name: "ProjectFlow Pro",
    tagline:
      "受託開発の「ヒアリング→要件定義→見積→請求」を1画面で管理するAI支援ツール",
    background:
      "AIエンジニア講座の課題や個人開発を進める中で、要件整理やヒアリング内容、提案資料などの情報が複数のメモやチャットに分散し、後から見返しづらいと感じることがあった。",
    motivation:
      "案件に関する情報を一元管理し、要件定義から提案・進捗管理までを効率的に進められるツールが必要だと考えて開発。",
    solution:
      "ヒアリング〜要件定義〜提案書〜MVP設計〜見積書〜請求書までを1つの画面で管理できるようにし、Claude APIでヒアリング質問案・見積項目のたたき台を生成。加えて「運用チェック」機能でVercel／Supabase／LINE Developersなどの権限確認や引き継ぎ事項をチェックリスト化し、納品後のトラブルを防ぐ設計にした。",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Claude API", "Vercel"],
    role: "要件定義・UI設計・実装・AI連携・デプロイまでを一人で担当（Claude Codeを活用したAI駆動開発）",
    links: {
      demo: "https://projectflow-pro-claude-code.vercel.app/",
    },
    screenshots: [
      {
        src: "/works/projectflow-pro/client-brief.png",
        alt: "ProjectFlow Pro のクライアントブリーフ入力画面",
      },
      {
        src: "/works/projectflow-pro/hearing.png",
        alt: "ProjectFlow Pro のヒアリング整理画面",
      },
      {
        src: "/works/projectflow-pro/email-template.png",
        alt: "ProjectFlow Pro のメールテンプレート画面",
      },
    ],
    future:
      "現在も継続的に改善を進めており、実務での活用を見据えながら機能追加やUI/UXの改善を行っている。",
    needsVerification: ["GitHubリポジトリを公開してよいか（公開URL）"],
  },
  {
    slug: "estate-notify-ai",
    name: "estate-notify-ai",
    tagline:
      "AIエンジニア講座の模擬案件として、不動産管理会社の問い合わせ対応を想定して開発したマルチチャネル通知システム",
    background:
      "不動産管理会社を想定した場合、メールやLINEなど複数チャネルから問い合わせが届き、緊急性の高い連絡が埋もれる可能性がある。",
    motivation:
      "AIエンジニア講座の学習目的として、緊急度の高い問い合わせほど見逃されやすいという想定課題に対し、実務を意識した通知・分類の仕組みを設計・実装した。",
    solution:
      "メール・LINEの問い合わせをSupabaseに保存し、Claude APIで「賃貸／売買／内見／クレーム」に自動分類する構成とした。通常はカテゴリ別にSlackへ通知し、クレームなど緊急性の高い問い合わせは担当者のLINEへPush通知する設計としている。管理画面では分類結果・緊急フラグ・通知ステータスを確認できる構成とし、LINEユーザーIDを画面にそのまま表示しないなど、個人情報を扱う実務を想定した設計としている。※本作品はAIエンジニア講座の模擬案件として制作した学習用アプリです。実在する企業・顧客のデータや個人情報は使用していません。",
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "Vercel Functions",
      "Vercel Cron",
      "Claude API",
      "Slack Web API",
      "LINE Messaging API",
    ],
    role: "要件定義・DB設計・API実装・AI分類ロジック・Slack/LINE連携・デプロイまでを一人で担当",
    links: {
      demo: "https://estate-notify-ai.vercel.app/",
    },
    needsVerification: ["GitHubリポジトリを公開してよいか（公開URL）"],
  },
  {
    slug: "line-faq-bot",
    name: "LINE FAQ Bot",
    tagline: "AIエンジニア講座の模擬案件として、小規模店舗を想定して開発したLINE FAQ Bot",
    background:
      "小規模店舗を想定した場合、営業時間や予約方法など同じ質問への対応に時間を取られることがある。",
    motivation:
      "AIエンジニア講座の学習目的として、定型的な問い合わせ対応を自動化し、スタッフの負担軽減を目指す仕組みを実務を想定して設計・実装した。",
    solution:
      "LINEに届いた質問をキーワードマッチングで判定し自動応答する構成とした。全角半角・カタカナひらがな・スペースなどの表記ゆれを正規化し、精度を担保できるようにした。管理画面からFAQの追加・編集・削除・有効/無効切替ができるようにし、Basic認証で保護。キーワードに一致しない質問は担当者へ通知し、対応漏れを減らせる構成とした。※本作品はAIエンジニア講座の模擬案件として制作した学習用アプリです。実在する店舗・顧客のデータは使用していません。",
    techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase (PostgreSQL)", "LINE Messaging API", "Vercel"],
    role: "模擬案件として、要件定義・DB設計・Bot実装・管理画面実装・デプロイまで一人で担当",
    links: {},
    needsVerification: [
      "READMEには実装済みの機能として記載されている一方、CLAUDE.mdには「早期段階でアプリコードは未着手」という記述が残っており、実際の完成度・公開状況の確認が必要",
      "デモURL・GitHubリポジトリの公開可否",
    ],
  },
  {
    slug: "kobutsu-daicho",
    name: "古物取引台帳システム",
    tagline: "古物商向け、取引記録の作成・保存・月次印刷を効率化する台帳ツール",
    background:
      "古物営業法により古物商には取引記録の台帳作成・保管義務があるが、自身が古物商として取引記録を管理する中で、紙やExcelでの入力の手間や記載漏れ、月次の集計・印刷作業の煩雑さを感じていた。",
    motivation:
      "自身で古物商許可を取得して取引を行う中で、取引記録の管理や月次の台帳作成をもっと効率化したいと考えたことをきっかけに開発した。",
    solution:
      "Streamlitの入力フォームから取引情報を登録すると、Googleスプレッドシートに自動保存される仕組みとした。管理IDの自動採番やヘッダーの自動生成により、入力の手間を軽減。年月を指定すると該当月のデータを抽出し、日本語フォントに対応したPDFの取引台帳を自動生成・出力できるようにし、月1回の台帳作成・印刷業務を効率化した。",
    techStack: ["Python", "Streamlit", "pandas", "gspread (Google Sheets API)", "ReportLab (PDF生成)"],
    role: "要件整理・実装・Googleスプレッドシート/PDF連携までを一人で担当",
    links: {},
    needsVerification: [
      "実際の運用実績の有無",
      "READMEが存在しないため、機能の全容はコード（app.py）から読み取れる範囲に限定している",
    ],
  },
  {
    slug: "dailyflow-system",
    name: "DailyFlow System",
    tagline:
      "LINE × Googleカレンダー連携により、副業・本業・プライベートの予定をLINEから管理できる個人用スケジュール管理システム",
    background:
      "副業・本業・プライベートの予定を複数のカレンダーやアプリで分けて管理していると、その都度アプリを切り替えて確認・登録する手間がかかる。副業と本業（看護師）を両立する中で、この煩雑さを感じることがあった。",
    motivation:
      "副業と本業（看護師）を両立する中で、予定管理をもっとシンプルにしたいと考え、自分用のスケジュール管理システムとして開発した。",
    solution:
      "LINEに自然な文章で予定を送るとGoogleカレンダーへ自動登録される仕組みとし、副業・本業・プライベートの予定を一つのカレンダーで一元管理できるようにした。LINEから直近の予定を確認できるほか、登録時に重複する予定がないかをチェックする機能も実装。さらに朝・夜の定時にその日・翌日の予定をLINEへ通知する機能を設け、確認の手間を減らせる構成とした。",
    techStack: [
      "Python",
      "FastAPI",
      "LINE Messaging API",
      "Google Calendar API",
      "APScheduler",
      "Git",
      "GitHub",
    ],
    role: "企画・要件整理・設計・実装まで一人で担当",
    links: {},
    future:
      "クラウドへのデプロイ、データの永続化、自然言語解析の精度向上などを今後の改善として計画している。",
    needsVerification: ["デモURL・GitHubリポジトリの公開可否"],
  },
];

export const otherWorks: OtherWork[] = [
  {
    slug: "todo-app",
    name: "ToDo管理アプリ",
    description:
      "シンプルなToDoリストWebアプリ。夜勤・不規則勤務の人でも使いやすいよう、画面テーマを切り替えられる「夜勤モード」を搭載。AIエンジニア講座の課題としてゼロから作成。",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "weather-app",
    name: "天気予報アプリ",
    description:
      "都市名を入力すると5日間・3時間ごとの天気予報を確認できるWebアプリ。気温・湿度・降水確率・風速などを日本語表示。AIエンジニア講座の課題として作成。",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenWeatherMap API"],
  },
  {
    slug: "travel-research-tool",
    name: "旅行プラン作成アプリ",
    description:
      "旅行条件を入力するとAIが観光・食事・カフェなどのおすすめを含む旅行プランを提案するWebアプリ。AIエンジニア講座の課題として作成。",
    techStack: ["Python", "Flask", "OpenAI API"],
  },
];
