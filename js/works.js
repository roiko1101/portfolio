/* =========================================================
   制作実績データ（ここだけ書き換えればギャラリーが更新されます）
   ---------------------------------------------------------
   type   : "youtube" … YouTube の URL を src に入れる
            "mp4"     … videos/ フォルダに置いた MP4 のパスを src に入れる
   src    : 空 ("") のままだとプレースホルダー枠が表示されます
   poster : MP4 のサムネイル画像（任意）。例 "videos/thumb01.jpg"
   ========================================================= */

// ▼ お問い合わせ先メールアドレス（料金表の「このプランで相談する」ボタンにも使われます）
window.CONTACT_EMAIL = "your-email@example.com";

window.WORKS = {
  // ▼ YouTube（16:9 横型）
  youtube: [
    {
      type: "youtube",
      src: "", // 例: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
      title: "ガジェット解説動画（約12分）",
      tags: ["解説", "テロップ", "図解アニメーション"],
      note: "カット・テロップ・BGM/SE・サムネイル制作まで一括対応",
    },
    {
      type: "youtube",
      src: "",
      title: "ゲーム実況 エンタメ編集（約15分）",
      tags: ["エンタメ", "効果音演出", "ズーム演出"],
      note: "長尺素材から見どころを抽出し、テンポ重視で構成",
    },
    {
      type: "mp4",
      src: "", // 例: "videos/youtube-sample.mp4"
      poster: "",
      title: "Vlog / 旅行動画（約8分）",
      tags: ["Vlog", "カラーグレーディング"],
      note: "LUT + 手動補正でトーンを統一",
    },
    {
      type: "mp4",
      src: "videos/hello.mp4",
      poster: "",
      title: "hello（約6秒）", // 仮タイトル
      tags: ["サンプル"],
      note: "",
    },
    {
      type: "mp4",
      src: "videos/sunset.mp4",
      poster: "",
      title: "sunset（約10秒）", // 仮タイトル
      tags: ["サンプル"],
      note: "",
    },
  ],

  // ▼ TikTok / ショート（9:16 縦型）
  tiktok: [
    {
      type: "mp4",
      src: "", // 例: "videos/tiktok-01.mp4"
      poster: "",
      title: "商品紹介ショート",
      tags: ["PR", "冒頭1秒フック"],
      note: "30秒 / 動きのあるテロップ",
    },
    {
      type: "mp4",
      src: "",
      poster: "",
      title: "切り抜きショート",
      tags: ["切り抜き", "自動字幕"],
      note: "横型 → 縦型リフレーム",
    },
    {
      type: "youtube",
      src: "", // YouTube Shorts の URL も可: "https://youtube.com/shorts/XXXXXXXXXXX"
      title: "ハウツー系ショート",
      tags: ["解説", "テンポ編集"],
      note: "45秒 / 無音カット済み",
    },
    {
      type: "mp4",
      src: "",
      poster: "",
      title: "トレンド音源 編集",
      tags: ["音ハメ", "トランジション"],
      note: "15秒 / ビート同期カット",
    },
  ],
};
