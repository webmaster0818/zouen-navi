import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const PAGE_URL = "https://zouen-navi.com/guide/tree-roots/";
const UPDATED_LABEL = "2026年12月25日";
const UPDATED_ISO = "2026-12-25";
const TITLE = "庭木の根が塀・舗装・排水に影響しているとき｜症状の見方と対処の選び方";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "駐車場のコンクリートが持ち上がる、ブロック塀にひびが入る、排水の流れが悪いといった症状の原因が、庭木の根にあることがあります。根はどこまで広がるのか、症状から何を疑うべきか、根を切ってよいのかについて、自分の敷地内で生じる根の問題を整理します。",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description:
      "根が構造物に影響している場合の症状の見方と、対処の選択肢を整理しています。",
  },
};

const toc = [
  { id: "roots-spread", label: "根は想定より浅く、広範囲に広がります" },
  { id: "roots-signs", label: "根が原因と考えられる4つの症状" },
  { id: "roots-confirm", label: "原因が根であるかを確認する" },
  { id: "roots-options", label: "対処の選択肢とそれぞれの適否" },
  { id: "roots-cut", label: "根を切ることのリスク" },
  { id: "roots-prevent", label: "これから植栽する場合に行える対策" },
  { id: "roots-order", label: "相談する際に伝える事項" },
  { id: "roots-faq", label: "よくある質問" },
  { id: "roots-sources", label: "参照した公的機関の資料" },
];

const signs = [
  {
    h: "舗装や敷石が持ち上がる、ひび割れる",
    b: "国土技術政策総合研究所（国総研）が国営公園で行った調査では、園路の端から1m以内に植えられた木で被害が多く、軽いひび割れから、舗装材や縁石の持ち上がりまで見られました。福岡市内の街路樹の調査では、縁石の浮き上がりが最も多く、舗装面の浮き上がり、舗装面のひび割れの順でした。",
  },
  {
    h: "ブロック塀が傾く、ひびが入る",
    b: "国土交通省の指針の参考資料は、越境した枝や根が隣地の構造物に被害を及ぼすことがあるとしています。原因が根であるかどうかにかかわらず、塀の傾きとひび割れは、国土交通省が示す点検項目に含まれ、一つでも不適合や分からないことがあれば専門家に相談するよう案内されています。木の手入れより先に、塀の安全を確認します。",
  },
  {
    h: "排水の流れが悪くなる",
    b: "国土交通省 東京国道事務所の街路樹管理マニュアルは、地下に埋設した配管の接続部から樹木の毛根が入り、管を詰まらせる事象が発生する場合があるとしています。木の近くに配管の接続部がある場合は、根も原因の候補になります。",
  },
  {
    h: "地面が盛り上がる、亀裂が入る",
    b: "木の根元から傾いていて、地際の周辺に亀裂や異常な盛り上がりがある場合、国土交通省の指針の参考資料は、すぐに倒れるおそれがある状態と評価しています。舗装の問題ではなく倒木の危険として、近づかずに樹木医などの専門家へ相談します。",
  },
];

const confirmItems = [
  {
    h: "木との距離を測る",
    b: "国総研の調査では、構造物と木の距離が近いほど影響が大きく、帯状の植栽地などで1m以上離れている場所では障害が見られませんでした。幹周が1.2〜1.3mのサクラ2本の比較では、縁石まで72cmの木で舗装の障害があり、110cmの木ではありませんでした。症状のある場所から幹までの距離を測り、業者に伝えます。",
  },
  {
    h: "縁石や舗装の下に隙間があるか",
    b: "国総研の調査では、縁石の下に根が入れる隙間があり、そこから舗装の下へ根が伸びていました。縁石や敷石の下に隙間が見える場合は、根が通っている可能性があります。",
  },
  {
    h: "同じ位置から撮影して比べる",
    b: "進行しているかどうかは、同じ場所を同じ角度から撮影した写真で比べます。段差の高さを測って日付とともに残しておくと、相談の際に経過を伝えられます。",
  },
  {
    h: "掘って確認する作業は業者に相談する",
    b: "地中には水道管やガス管、電気の配線が通っていることがあります。東京国道事務所のマニュアルは、木に必要な根の範囲を掘削する場合、根の切断を防ぐため極力人力で行うこと、露出した根は乾燥しないように保護することを求めています。",
  },
];

const options = [
  {
    h: "根を切る・減らす",
    good: "原因の根が特定でき、切っても木を支える根が残る",
    b: "東京国道事務所のマニュアルは、根を損傷しないように周辺の土を掘り、原因の根を鋭利な刃物で切り、切断面に防菌癒合剤を塗布するとしています。切った後は、根が入る隙間をつくらないための根系遮断シートの設置や植栽基盤の拡張で、再発を防ぎます。",
  },
  {
    h: "根と構造物の間に仕切りを設ける",
    good: "舗装や塀を改修する機会があり、木は残したい",
    b: "国総研の試験施工では、根切りとあわせて、舗装と植栽地の境界に根系遮断シートを設置しました。深さは、表層に伸びる根を対象とした300mmと、深い層までの根を遮断するための600mmの2種類です。",
  },
  {
    h: "構造物を作り直す",
    good: "根を切ると木が危険になる、木を残したい",
    b: "国土交通省の指針の参考資料は、縁石や舗装の固定を強固にする方法、舗装の下に根の侵入を防ぐ措置を施す方法、可能であれば園路を木から離して再整備する方法を挙げています。庭木の手入れとは別の工事になるため、対応できる業者かどうかを確認します。",
  },
  {
    h: "根が伸びる場所を広げる",
    good: "植え桝や花壇が木の大きさに対して狭い",
    b: "国総研の調査は、植栽基盤が狭く、木と構造物が近いほど障害が顕著になる傾向があるとしています。国土交通省の指針の参考資料も、根が健全に伸びられる植栽基盤への改良を対策に挙げています。",
  },
  {
    h: "木を移植する・伐採する",
    good: "木を支える根の多くを切らなければならない",
    b: "東京国道事務所のマニュアルは街路樹について、木を支える根の多く（2／3方向の支持根）を切断せざるを得ない場合は、倒木の可能性が高くなるため撤去・更新を検討するとしています。庭木でも、残せるかどうかの判断は樹木医などの専門家に依頼します。",
  },
  {
    h: "段差だけを先に解消して経過を観察する",
    good: "木と塀に傾きがなく、段差が小さい",
    b: "東京国道事務所のマニュアルは、歩道の段差について、すり付け舗装などで改善する対応を行っているとしています。つまずきの危険を先に減らし、段差の写真と高さを記録して経過を確認します。",
  },
];

const cutRisks = [
  {
    h: "木が倒れる危険が高まる",
    b: "東京国道事務所のマニュアルは、支持根が複数ある場合はすべてを切断せず、支持力を残すよう努めるとしています。安全性に懸念がある場合は、地上部を軽くする剪定や支柱の設置を検討します。背が高い木や、周囲に建物がなく風を受けやすい場所の木は、特に注意が必要とされています。",
  },
  {
    h: "必要な根の範囲は幹の太さから見積もる",
    b: "同マニュアルは、木の生育に必要な根の範囲の目安として、胸高直径の18倍を半径とする円を示しています。胸高直径20cmの木であれば、半径3.6mです。庭ではこの範囲をすべて避けられないことが多いため、切る位置と量を専門家と決めます。",
  },
  {
    h: "切り口から腐朽が進むことがある",
    b: "同マニュアルは、腐朽菌の侵入を防ぐために切断面へ防菌癒合剤を塗布するとしています。支持根を切った木を残す場合は、腐朽や倒伏の危険性を、通常の点検より短い期間（状況により1〜3年程度）で点検するとしています。",
  },
  {
    h: "越境した根の場合は前提が変わります",
    b: "隣地から侵入してきた根については、法律上の扱いが別に定められています。自分の敷地内の木か、隣地の木かによって考え方が変わるため、境界をまたぐ場合は、越境した枝と根のページを先にご確認ください。",
  },
];

const preventItems = [
  {
    h: "構造物からの距離を確保する",
    b: "塀、縁石、舗装、排水経路から離して植えます。国総研の調査では、園路の端から1m以内に植えられた木で被害が多く見られました。植えるときの幹の細さではなく、成長後の大きさで位置を決めます。",
  },
  {
    h: "狭い場所には大きくならない木を選ぶ",
    b: "東京国道事務所のマニュアルは、植樹帯の幅が十分に確保できない箇所では、大径化しない樹種を選択するとしています。国総研の福岡市内の調査でも、植栽地の幅に対して幹が太いほど、根上がりの発生率が高くなりました。",
  },
  {
    h: "根上がりが多かった樹種を把握する",
    b: "福岡市内の街路樹16種6,094本の調査では、32.3%に根上がりの障害がありました。樹種別では、モミジバフウ57.4%、ソメイヨシノ56.6%、クスノキ40.3%、イチョウ36.2%、ケヤキ35.9%の順です。ヤマボウシ、モチノキ、ベニバナトチノキでは障害が見られず、シマトネリコも0.4%でした。街路樹の結果のため、庭では目安として使います。",
  },
  {
    h: "根が伸びる土を用意する",
    b: "東京国道事務所のマニュアルは、街路樹を植え替える際の目安として、有効土層厚はおおむね0.9m、土壌改良の範囲は縦横とも2.0mとしています。植える前に、固い層や砕石がないかを確認します。",
  },
];

const orderItems = [
  {
    h: "症状の写真と発生時期を伝える",
    b: "割れている場所、持ち上がっている段差、傾いている塀を、近接で撮影したものと、木が一緒に写る位置から撮影したものの両方があると、位置関係が伝わります。",
  },
  {
    h: "樹種と植栽からの年数",
    b: "分かる範囲で構いません。樹種が分からなければ、葉と幹の写真を添えてください。地面から1.2mほどの高さの幹の太さも測っておくと、根の範囲を見積もる際の目安になります。",
  },
  {
    h: "地中の埋設物を伝える",
    b: "水道、ガス、排水、電気の配管・配線について、図面が残っていれば提示できるようにしておきます。掘削作業を伴う場合、掘る位置を決めるために必要な情報です。",
  },
  {
    h: "木を残したいかどうかを先に伝える",
    b: "残す前提なのか、場合によっては撤去してもよいのかという方針によって、提案の内容が変わります。決めかねている場合は、その旨を伝えて選択肢を提示してもらってください。",
  },
  {
    h: "対応できる工事区分かどうかを確認する",
    b: "庭木の手入れが中心の業者に、舗装や塀の作り直しまで依頼できるとは限りません。木と構造物の両方の工事が必要になる場合があるため、どこまで対応できるかを最初にご確認ください。",
  },
];

const faqs = [
  {
    q: "駐車場のコンクリートが割れてきました。庭木の根が原因でしょうか。",
    a: "割れ方だけでは判断できません。国土技術政策総合研究所の調査では、園路の端から1m以内に植えられた木で被害が多く、縁石の下の隙間から根が舗装の下へ伸びていました。木との距離、縁石や舗装の下の隙間、段差が進行しているかを確認し、写真とあわせて業者に相談してください。",
  },
  {
    q: "邪魔な根を自分で切ってもよいですか。",
    a: "太い根や幹に近い根は、木を支えている可能性があるため、自分で切らずに業者や樹木医に相談してください。国土交通省 東京国道事務所の街路樹管理マニュアルは、支持根をすべて切らないこと、鋭利な刃物で切って切断面に防菌癒合剤を塗布すること、細い根もできるだけ保全することを求めています。",
  },
  {
    q: "根を切らずに済む方法はありますか。",
    a: "あります。国土交通省の指針の参考資料は、根が健全に伸びられる植栽基盤への改良、縁石や舗装の固定を強固にする方法、園路を木から離して再整備する方法などを挙げています。どれが適しているかは、木の大きさと構造物までの距離、木を残したいかどうかによって異なります。",
  },
  {
    q: "排水の詰まりが何度も起きます。根が入っている可能性はありますか。",
    a: "可能性はあります。国土交通省 東京国道事務所のマニュアルは、地下に埋設した配管の接続部から樹木の毛根が入り、管を詰まらせる事象が発生する場合があるとしています。配管の中の確認は排水設備の業者に依頼してください。地面全体の水の動きについては、庭の水はけのページで解説しています。",
  },
  {
    q: "隣の家から伸びてきた根はどう扱えばよいですか。",
    a: "自分の敷地内の木か、隣地の木かによって前提が変わります。境界を越えた根については法律上の扱いが別に定められており、枝とも扱いが異なります。隣家にはみ出した庭木の枝と根のページで解説していますので、そちらを先にご確認ください。",
  },
];

const sources = [
  { org: "国土技術政策総合研究所", title: "樹木の根上り対策に関する調査", note: "（研究期間 平成18〜20年度）", url: "https://www.nilim.go.jp/lab/ddg/seika/nendopdf/814.pdf", link: false },
  { org: "国土交通省 関東地方整備局 東京国道事務所", title: "街路樹管理マニュアル", note: "（令和4年2月）", url: "https://www.ktr.mlit.go.jp/ktr_content/content/000821452.pdf", link: true },
  { org: "国土交通省", title: "都市公園の樹木の点検・診断に関する指針（案）参考資料", note: "（平成29年9月）", url: "https://www.mlit.go.jp/common/001203394.pdf", link: true },
  { org: "国土交通省", title: "ブロック塀の点検のチェックポイント", note: "", url: "https://www.mlit.go.jp/common/001239765.pdf", link: true },
];

export default function TreeRootsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: TITLE,
        description:
          "根が構造物に影響している場合の症状の見方と、対処の選択肢を整理しています。",
        dateModified: UPDATED_ISO,
        author: { "@type": "Organization", name: "造園ナビ" },
        publisher: { "@type": "Organization", name: "造園ナビ", url: "https://zouen-navi.com/" },
        mainEntityOfPage: PAGE_URL,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "庭木の根と構造物" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">庭づくりガイド</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">{TITLE}</h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={UPDATED_ISO}>最終更新：{UPDATED_LABEL}</time>
          <span className="w-px h-3 bg-border" />
          <span>造園ナビ編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          駐車場のコンクリートに段差ができている、ブロック塀の一か所のみひびが広がってきた、排水の詰まりを除去してもしばらくすると再発するといった症状があります。
          こうした症状の原因が、庭に植えた木の根であることがあります。国土技術政策総合研究所の調査では、園路の端から1m以内に植えられた木で、舗装や縁石の持ち上がりが多く見られました。
          本ページでは、根が原因と考えられる症状の見分け方と、原因が判明した場合に取れる対処を整理します。
        </p>
      </header>

      <nav className="my-10 rounded-2xl border border-border bg-surface-alt p-5">
        <p className="font-bold text-text-primary mb-3 text-sm">目次</p>
        <ol className="space-y-2 text-sm list-decimal list-inside marker:text-text-muted">
          {toc.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className="text-primary hover:underline">
                {t.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="roots-spread" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          根は想定より浅く、広範囲に広がります
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          国土技術政策総合研究所（国総研）は、公園の園路などが持ち上がる被害の原因を、地表面近くに伸びる木の根が太くなることと説明しています。
          同研究所の調査では、木が大きくなるほど根の伸びる範囲は広がり、侵入できる隙間があればどこへでも根を伸ばしていました。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          国土交通省の指針の参考資料は、根上がりを、根が水分と養分を求めて伸長範囲を広げようとし、舗装の下の隙間に侵入することで発生すると説明しています。
          植栽基盤が狭いこと、木と構造物が近いこと、舗装の下に根が入りやすい隙間があることが、発生の要因です。
        </p>
        <div className="rounded-2xl border border-border bg-surface-alt p-5">
          <p className="text-[15px] leading-8 text-text-secondary">
            国総研が掘削して調べたサクラでは、舗装の下に伸びた0.5〜1cm程度の太さの根が部分的に太り、直径3cm程度の塊になって、アスファルトを持ち上げる主な要因になっていました。
          </p>
        </div>
      </section>

      <section id="roots-signs" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          根が原因と考えられる4つの症状
        </h2>
        <ol className="space-y-4">
          {signs.map((s, i) => (
            <li key={s.h} className="flex items-start gap-3">
              <span className="mono text-primary flex-shrink-0 mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-bold text-text-primary mb-1">{s.h}</h3>
                <p className="text-[15px] leading-8 text-text-secondary">{s.b}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="roots-confirm" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          原因が根であるかを確認する
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          舗装のひび割れや塀の傾きは、根以外の原因でも生じます。木に手を加える前に、次の点を確認します。
        </p>
        <div className="space-y-4">
          {confirmItems.map((c) => (
            <div key={c.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{c.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{c.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          水が関わる場合の切り分けは
          <Link href="/guide/drainage/" className="text-primary underline underline-offset-2 mx-1">
            庭の水はけが悪いときの原因と対処
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="roots-options" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          対処の選択肢とそれぞれの適否
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          根を切る以外にも対処方法はあります。木を残したいかどうかによって、選べる方法が変わります。
        </p>
        <div className="space-y-4">
          {options.map((o) => (
            <div key={o.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{o.h}</h3>
              <p className="text-sm text-text-muted mb-2 leading-7">適している状況：{o.good}</p>
              <p className="text-[15px] leading-8 text-text-secondary">{o.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          木を残さない判断に至った場合の進め方は
          <Link href="/service/felling/" className="text-primary underline underline-offset-2 mx-1">
            庭木の伐採費用相場と業者の選び方
          </Link>
          にまとめています。
        </p>
      </section>

      <section id="roots-cut" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          根を切ることのリスク
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          根の切断は、舗装の持ち上がりへの抜本的な対策になる一方で、木を支える力と木の健康に影響します。
        </p>
        <div className="space-y-4">
          {cutRisks.map((c) => (
            <div key={c.h} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{c.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{c.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          風を受けた際の挙動については
          <Link href="/guide/storm-care/" className="text-primary underline underline-offset-2 mx-1">
            台風・強風に備える庭木の点検
          </Link>
          、境界をまたぐ根の扱いは
          <Link href="/guide/neighbor-branch/" className="text-primary underline underline-offset-2 mx-1">
            隣家にはみ出した庭木の枝と根
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="roots-prevent" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          これから植栽する場合に行える対策
        </h2>
        <div className="space-y-4">
          {preventItems.map((p) => (
            <div key={p.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{p.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{p.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          品種ごとの性質は
          <Link href="/plant/symbol-tree/" className="text-primary underline underline-offset-2 mx-1">
            シンボルツリーのおすすめ
          </Link>
          と
          <Link href="/plant/low-maintenance/" className="text-primary underline underline-offset-2 mx-1">
            手入れが容易な庭木のおすすめ
          </Link>
          にまとめています。
        </p>
      </section>

      <section id="roots-order" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          相談する際に伝える事項
        </h2>
        <ol className="space-y-4">
          {orderItems.map((o, i) => (
            <li key={o.h} className="flex items-start gap-3">
              <span className="mono text-primary flex-shrink-0 mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-bold text-text-primary mb-1">{o.h}</h3>
                <p className="text-[15px] leading-8 text-text-secondary">{o.b}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="roots-faq" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          よくある質問
        </h2>
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="roots-sources" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          参照した公的機関の資料
        </h2>
        <ul className="space-y-2 text-sm leading-7 text-text-secondary list-disc pl-5">
          {sources.map((x) => (
            <li key={x.title}>
              {x.org}「
              {x.link ? (
                <a href={x.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  {x.title}
                </a>
              ) : (
                x.title
              )}
              」{x.note}
              {!x.link && <span className="break-all">（{x.url}）</span>}
            </li>
          ))}
        </ul>
        <p className="text-xs text-text-muted mt-3">
          いずれも{UPDATED_LABEL}確認。各資料は公園や街路の樹木を対象としたもので、本ページでは記載を要約しています。
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          関連ページ
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { href: "/guide/neighbor-branch/", label: "隣家にはみ出した庭木の枝と根" },
            { href: "/guide/storm-care/", label: "台風・強風に備える庭木の点検" },
            { href: "/guide/drainage/", label: "庭の水はけが悪いときの原因と対処" },
            { href: "/service/felling/", label: "庭木の伐採費用相場と業者の選び方" },
            { href: "/guide/dead-tree/", label: "庭木が枯れたかどうかの見分け方" },
            { href: "/guide/stump-removal/", label: "伐採した木の切り株｜残す・抜根する・削る" },
            { href: "/guide/tree-doctor/", label: "樹木医に相談する場面" },
          ].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block rounded-2xl border border-border bg-surface p-4 text-text-primary font-medium hover:border-primary transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center">
        <p className="text-sm text-text-secondary mb-4">
          木と構造物のどちらに手を加えるかによって相談先が変わります。まずは両方に対応できるかをご確認ください。
        </p>
        <Link
          href="/ranking/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-white font-bold hover:opacity-90 transition-opacity"
        >
          掲載サービスを比較する
        </Link>
        <p className="mt-3 text-xs text-text-muted">
          本ページにはPR（広告）を含む場合があります。掲載情報は{UPDATED_LABEL}時点のものです。
        </p>
      </div>
    </article>
  );
}
