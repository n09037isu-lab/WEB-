# 山歩き身体ラボ UI実装計画

## 目的

生成済みリファレンス画像をもとに、個人運営の「登山 × AI × 理学療法」サイトを React + Tailwind CSS で実装する。対象は6ページ相当の下層ページを持つシングルページ体験で、リファレンス画像の白/緑基調、個人運営の温度感、医療/AI/山岳の融合表現を忠実に再現する。

## 技術方針

- React + Vite
- Tailwind CSS
- 画像素材は `/image-gen` スキル生成物を `public/assets` に固定配置
- ラスターアイコンは使用せず、透明背景のインラインSVGで実装
- アニメーションは CSS keyframes / IntersectionObserver / hover transition で実装
- 6ページはページ切り替えではなく、リファレンスボードに合わせた6つのページセクションとして配置

## 再現基準

- ブランド: `山歩き身体ラボ`
- ナビ: `ホーム / 解析 / プログラム / 運営者 / 料金・予約`
- 基調色:
  - `#F8FAF7` Snow white
  - `#1F5F46` Alpine green
  - `#0F2F25` Forest shadow
  - `#DDEADF` Moss mist
  - `#7BC9A4` Signal mint
  - `#64706A` Granite gray
  - `#D9E1DC` Cloud line
- 角丸: 8px中心
- カード: 細い罫線、弱い影、白/半透明
- 余白: 参照画像同様に広め、情報密度は高すぎない
- 個人運営感: 運営者紹介、相談導線、オンライン相談、個別提案を明示

## TODO

1. プロジェクト基盤を作成する
   - `package.json`
   - `vite.config.js`
   - `index.html`
   - Tailwind設定
   - `src` と `public/assets` 構成

2. 画像素材を配置する
   - 参照ボード画像
   - AI歩行解析ヒーロー
   - 理学療法プログラムヒーロー
   - 登山者向けコンディショニングヒーロー
   - 山行ログレポートヒーロー
   - 運営者紹介ヒーロー

3. デザインシステムを実装する
   - Tailwind tokens
   - 共通 Header
   - Logo
   - Button
   - Card
   - Icon
   - SectionFrame

4. 6ページ相当のUIを実装する
   - AI歩行解析
   - 理学療法プログラム
   - 登山者向けコンディショニング
   - 山行ログレポート
   - 運営者紹介
   - 料金・予約

5. リッチアニメーションを追加する
   - Hero image slow zoom
   - Motion tracking pulse
   - Report/chart line reveal
   - Card hover lift
   - Section reveal
   - CTA hover motion

6. Browser Useで確認する
   - ローカルURLを開く
   - 1440px幅で参照画像に近い構図を確認
   - スクロール時の重なり、文字切れ、アニメーションの破綻を確認

7. 修正PDCA
   - 余白、色、文字サイズ、カード密度、画像トリミングを調整
   - 画面チェックで基準未達の箇所を修正
