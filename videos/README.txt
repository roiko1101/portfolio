このフォルダに自分の MP4 動画（とサムネイル画像）を置いてください。
例: videos/tiktok-01.mp4 を置いたら、js/works.js の src に "videos/tiktok-01.mp4" と書きます。
※ ブラウザで再生しやすいよう H.264 + AAC の MP4 を推奨します。
  ffmpeg -i input.mov -c:v libx264 -crf 20 -preset slow -c:a aac -b:a 192k -movflags +faststart output.mp4
