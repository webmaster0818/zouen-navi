import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const PAGE_URL = "https://zouen-navi.com/guide/bamboo-vine/";
const UPDATED_LABEL = "2026年12月28日";
const UPDATED_ISO = "2026-12-28";
const TITLE = "庭の竹・笹は地上を切っても地下茎が残る｜広がり方・止め方とつる植物の外し方";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "庭の竹・笹は、地上の竹を切っても地中の地下茎が残るため翌年も生えてきます。香川県は竹の地下茎が1年に5m以上伸びるといわれ、地表から30cm程度までに集中するとしています。佐賀県は駆除方法に再生竹の伐竹・刈払いの継続、薬剤の注入、地下茎の除去を挙げています。",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description:
      "地下茎で広がる竹・笹と、巻きついて伸びるつる植物への対処の順序を整理しています。",
  },
};

const toc = [
  { id: "bv-body", label: "対処が難しい原因は、生えている場所に本体がないことです" },
  { id: "bv-bamboo", label: "竹・笹が広がる仕組みと対処方法" },
  { id: "bv-vine", label: "つる植物は取り付いている対象によって分けて考える" },
  { id: "bv-untangle", label: "木に絡んだつるを外す際の手順" },
  { id: "bv-worse", label: "状況を悪化させる対処" },
  { id: "bv-ask", label: "業者に相談する際に伝える事項" },
  { id: "bv-faq", label: "よくある質問" },
  { id: "bv-sources", label: "本ページで参照した公的機関の資料" },
];

const bambooSteps = [
  {
    h: "広がっている範囲を確認する",
    b: "新しく生えてきた場所を、日付と一緒に図や写真で記録します。国土交通省 関東地方整備局の下館河川事務所が、竹が入り込んだ堤防を掘って調べた結果では、直径1cm以上の代表的な地下茎は最大で5m程度伸びており、竹林（発生源）に近いほど根が多くなっていました。農林水産省は、地下茎が1年に最大で5〜8m伸びた記録があると紹介しています。竹を植えた覚えがない庭に生えてきた場合は、周囲に竹林がないかも確認します。",
  },
  {
    h: "年に複数回、時期を分けて刈る",
    b: "下館河川事務所は、堤防の竹を5月・6月・8月・10月に調べ、年3回の除草の効果を確かめています。5月に刈った後、6月には本数・高さとも増えましたが、8月以降10月までに新しく出た竹はわずかで、年3回以上の除草で竹を抑えられる可能性があるとしています。竹をなくす効果までは確かめられておらず、群馬県林業試験場は、再生した竹の刈払いを、ほぼ生えてこなくなるまで数年続ける必要があるとしています。刈払機で切った竹は切り口がとがって危険なため、刈った場所を歩く際は足元に注意してください。",
  },
  {
    h: "地下に仕切りを設置する場合は、地下茎の深さを先に確かめる",
    b: "地下茎が入り込む経路を、板状の資材などで塞ぐ方法です。地下茎の深さは、香川県が竹林で地表から30cm程度までに集中するとし、下館河川事務所の堤防の調査では40cmより深い場所にはほとんど見られませんでした。どちらも庭を調べた結果ではないため、仕切りの深さは、実際に掘って地下茎の位置を確かめてから業者と決めてください。掘削の前に、配管や配線の位置も確認します。",
  },
  {
    h: "発生源が自分の敷地にない場合",
    b: "隣地や道路の向こうから地下茎が伸びてきている場合、自分の庭の中だけで刈っても、敷地の外にある地下茎は残ります。仕切りを設置するか、発生源の土地の所有者と協議するかを検討します。",
  },
];

const vineTypes = [
  {
    h: "建物や塀に張り付いているもの",
    b: "外す前に、壁の塗装や目地の状態を写真で残します。無理に引き剥がさず、目立たない場所で少しだけ外し、壁に跡が残らないかを確かめてください。塗装や目地に傷みがある場合は、外壁の業者にも相談します。",
  },
  {
    h: "樹木に巻きついているもの",
    b: "幹に巻きついているのか、枝葉の上にかぶさっているのかを確認し、つるをたどって根元の位置を探します。上部まで伸びている場合は高所作業になるため、下から引っ張らず、業者にご相談ください。",
  },
  {
    h: "地面を覆って広がるもの",
    b: "残したい植物と混ざっていないかを確認し、範囲を決めて端から取り除きます。後日また生えてくる場所がないかを、同じ範囲で確認します。",
  },
  {
    h: "取り除いても同じ場所から生えてくるもの",
    b: "地中に根が残っていないかを確認します。種類が分からない場合は、葉・つる・根元の写真を撮っておくと、業者に相談する際に状態を伝えやすくなります。",
  },
];

const untangleSteps = [
  {
    h: "最初に根元を切断する",
    b: "つるを幹に沿って下までたどり、根元の位置で切ります。国土交通省の「公園緑地工事共通仕様書」（令和6年5月）も、既存の樹木の生育の障害や景観の支障となるつる性植物のつる切りについて、つるを根元から切り取るよう定めています。公園の工事の仕様書ですが、庭木で作業する際の参考になります。",
  },
  {
    h: "無理に引き剥がさない",
    b: "幹に密着しているつるを力任せに引くと、樹皮を傷めるおそれがあります。外しにくい部分は残し、日を置いてから状態を確かめます。",
  },
  {
    h: "高所のつるは業者に相談する",
    b: "手の届かない高さに残ったつるは、脚立に乗って引っ張らず、業者にご相談ください。",
  },
  {
    h: "除去後の跡を確認する",
    b: "つるが巻いていた部分に食い込んだ跡がないか、その上の枝に枯れがないかを確認します。",
  },
];

const makeWorse = [
  {
    h: "地上部のみを1回刈って終える",
    b: "地上の竹を刈っても地下茎は残ります。群馬県林業試験場は、竹林をすべて伐採しても、翌年に新しい竹が再生する事例が多いとしています。1回で終わらせる前提ではなく、年に複数回、数年続ける前提で計画します。",
  },
  {
    h: "境目の地下茎を切るだけで終える",
    b: "下館河川事務所の試験では、竹が入り込んだ堤防で根切り（地中の根や地下茎を切る作業）をしても、竹の高さと本数を抑える効果はなく、根切りをした場所では6月以降に小さな竹が多数生えました。同事務所は、根切りをした場所で本数が増える可能性があるとしています。掘って切るだけで終えず、その後の刈り取りまで合わせて計画してください。",
  },
  {
    h: "地下茎が残った土を別の場所へ移す",
    b: "掘り上げた土に地下茎が混ざっていないかを確認し、庭の別の場所や他人の土地へ移さないでください。地下茎は、お住まいの市区町村のごみの出し方に従って処分します。",
  },
];

const askItems = [
  {
    h: "発生源の位置",
    b: "自分の敷地内に発生源があるのか、隣地や道路の向こうから侵入しているのかによって、作業の範囲も対処の方法も変わります。不明な場合は、生えている場所の写真を複数の角度から撮影して伝えます。",
  },
  {
    h: "発生時期と広がり方",
    b: "前年からなのか、数年前からなのか、生える場所が毎年増えているのか、同じ場所なのかを伝えます。毎年の写真があれば一緒に見せます。",
  },
  {
    h: "地中の埋設物",
    b: "掘削作業となる可能性があるため、配管、配線、浄化槽、水道管の位置を伝えます。分かる範囲で構いません。図面が残っていれば、それを提示することが確実です。",
  },
  {
    h: "根まで除去したいのか、抑制したいのか",
    b: "完全に除去するのか、広がらない状態を維持できればよいのかによって、工事の規模が大きく変わります。予算や条件によっては、抑制する方向で計画するという選択肢もあります。",
  },
];

const faqs = [
  {
    q: "笹や竹の地下茎は、地上を切断すれば枯れますか。",
    a: "地上の竹・笹を切っても、地下茎が残っていれば翌年も生えてきます。佐賀県の業務報告書は、竹林の駆除方法として、再生竹の伐竹と刈払いを5年程度継続する方法、除草剤を竹稈に注入して枯らす方法、地下茎を取り除く方法を挙げています。いずれも手間や時間、費用がかかるとされています。",
  },
  {
    q: "隣の敷地から竹が入ってきています。自分で切ってよいですか。",
    a: "自分の敷地に生えてきた竹の扱いと、隣地に立ち入る作業の扱いは異なります。隣地に入る必要がある場合や、境界の上に生えている場合は、作業の前に隣地の所有者と協議してください。自分の敷地の竹を刈っても、隣地にある地下茎は残るため、再び生えてくることがあります。",
  },
  {
    q: "竹は薬剤で枯らせますか。",
    a: "佐賀県の業務報告書は、竹林の駆除方法の一つに、除草剤を竹稈に注入して枯らす方法を挙げています。一方、下館河川事務所が堤防のマダケに除草剤を含むテープを巻き付けた試験では、効果が見られませんでした。薬剤は、製品のラベルで竹に使えるか、使用できる場所と方法を確認してください。周囲に残したい樹木や芝がある庭では、使用する前に業者にご相談ください。",
  },
  {
    q: "つるを切ったのに、また同じ場所から伸びてきます。",
    a: "根元が残っている可能性があります。幹や壁に沿って地面までたどり、どこから立ち上がっているのかを確認してください。",
  },
  {
    q: "木に巻きついたつるを放っておくとどうなりますか。",
    a: "国土交通省の「公園緑地工事共通仕様書」（令和6年5月）は、既存の樹木の生育の障害となるつる性植物を、根元から切り取る作業の対象としています。幹に食い込んでいないか、枝葉を覆っていないかを確認し、上部まで伸びている場合は業者にご相談ください。",
  },
  {
    q: "一度取り除けば、もう出てこなくなりますか。",
    a: "地下茎が残っていると再び生えてきます。群馬県林業試験場は、再生した竹の刈払いを、ほぼ生えてこなくなるまで続ける必要があり、数年かかると考えられるとしています。取り除いた後も、翌年以降に生えてこないかを確認してください。",
  },
];

const sources = [
  {
    org: "香川県 森林・林業政策課",
    title: "２竹林整備の必要性（2026年11月24日確認）",
    url: "https://www.pref.kagawa.lg.jp/rinsei/seibi/tikurin/2_seibi.html",
  },
  {
    org: "佐賀県 業務報告書",
    title: "効率的な竹林拡大抑制手法の開発（2026年11月24日確認）",
    url: "https://www.pref.saga.lg.jp/kiji00367239/3_67239_129678_up_5luuobk1.pdf",
  },
  {
    org: "群馬県林業試験場",
    title: "除草剤を用いて竹林の拡大を防ぐ方法（2026年11月24日確認）",
    url: "https://www.pref.gunma.jp/uploaded/attachment/45924.pdf",
  },
  {
    org: "国土交通省 関東地方整備局 下館河川事務所",
    title: "堤防に侵入する竹の対策の取組について（2026年12月28日確認）",
    url: "https://www.ktr.mlit.go.jp/ktr_content/content/000858059.pdf",
  },
  {
    org: "国土交通省 都市局 公園緑地・景観課",
    title: "公園緑地工事共通仕様書 令和6年5月 6-4-5 林地育成工（2026年12月28日確認）",
    url: "https://www.mlit.go.jp/toshi/park/content/001742862.pdf",
  },
  {
    org: "農林水産省 aff 2021年3月号",
    title: "身近で不思議なタケの生態に迫る！（2026年12月28日確認）",
    url: "https://www.maff.go.jp/j/pr/aff/2103/spe1_01.html",
  },
];

export default function BambooVinePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: TITLE,
        description:
          "竹・笹の地下茎とつる植物の広がり方、対処方法、状況を悪化させる対処を整理しています。",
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

      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "竹・笹・つる植物" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">庭づくりガイド</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">{TITLE}</h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={UPDATED_ISO}>最終更新：{UPDATED_LABEL}</time>
          <span className="w-px h-3 bg-border" />
          <span>造園ナビ編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          庭の竹・笹は、地上に出ている竹を切っても、地中を横に伸びる地下茎が残るため、翌年も同じ場所やその周りから生えてきます。香川県は、竹の地下茎は1年間に5m以上も伸びるといわれ、竹林では地表から30cm程度までに地下茎が集中するとしています。群馬県林業試験場は、竹林を皆伐しても翌年に新しいタケが再生する事例が多い理由を、地下に張り巡らされた地下茎の節に1個ずつある側芽（芽子）から発生するためと説明しています。再生したタケの刈払いは、ほぼ生えてこなくなるまで続ける必要があり、数年かかると考えられるとしています（いずれも2026年11月24日確認）。
        </p>
        <div className="my-5 rounded-2xl border border-border bg-surface-alt p-5">
          <p className="font-bold text-text-primary mb-2 text-sm">要点</p>
          <ul className="list-disc pl-5 space-y-1 text-[15px] leading-7 text-text-secondary">
            <li>地上の竹・笹を切るだけでは地下茎は残り、生え続けます。</li>
            <li>佐賀県の業務報告書は、竹林の駆除方法として、再生竹の伐竹と刈払いを5年程度継続する方法、除草剤を竹稈に注入して枯らす方法、地下茎を取り除く方法を挙げ、いずれも手間・時間・費用がかかるとしています。</li>
            <li>下館河川事務所（国土交通省）の堤防での試験では、地中の根を切った場所で竹の本数が増え、年3回の除草では8月以降に新しく出る竹がわずかでした。</li>
            <li>隣地から地下茎が入ってくる場合は、自分の庭の中だけで刈っても、隣地の地下茎は残ります。</li>
            <li>つる植物は、絡んだ部分を引き剥がすより先に根元を切ります。</li>
          </ul>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          本ページでは、竹・笹が広がる仕組みと対処方法、つる植物をどこから切断するのか、状況を悪化させる対処を整理します。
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

      <section id="bv-body" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          対処が難しい原因は、生えている場所に本体がないことです
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          竹は、地中を横に伸びる地下茎の節にある芽からタケノコが生じます（農林水産省）。地上に出ている竹を1本切っても、地下茎は残ります。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          つる植物も、目に付くのは壁や木に絡んだ部分です。絡んだ部分を外す前に、つるをたどって根元の位置を確認します。
        </p>
        <div className="rounded-2xl border border-border bg-surface-alt p-5">
          <p className="text-[15px] leading-8 text-text-secondary">
            いずれも、作業に着手する前に、地下茎や根元がどこにあるかを確認してください。
          </p>
        </div>
      </section>

      <section id="bv-bamboo" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          竹・笹が広がる仕組みと対処方法
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          竹は、地中を横に伸びる地下茎によって範囲を広げます。地上の本数だけでなく、地下茎がどこまで伸びているかを確認します。
        </p>
        <ol className="space-y-4">
          {bambooSteps.map((x, i) => (
            <li key={x.h} className="flex items-start gap-3">
              <span className="mono text-primary flex-shrink-0 mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-bold text-text-primary mb-1">{x.h}</h3>
                <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          境界を越える枝と根の扱いは
          <Link href="/guide/neighbor-branch/" className="text-primary underline underline-offset-2 mx-1">
            隣家にはみ出した庭木の枝と根
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="bv-vine" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          つる植物は取り付いている対象によって分けて考える
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          つる植物といっても、どこに取り付いているかによって問題の内容が変わります。
        </p>
        <div className="space-y-4">
          {vineTypes.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="bv-untangle" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          木に絡んだつるを外す際の手順
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          木を傷めないよう、根元の切断から始めます。
        </p>
        <ol className="space-y-4">
          {untangleSteps.map((x, i) => (
            <li key={x.h} className="flex items-start gap-3">
              <span className="mono text-primary flex-shrink-0 mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-bold text-text-primary mb-1">{x.h}</h3>
                <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          幹や枝の症状の見方は
          <Link href="/guide/pest-disease/" className="text-primary underline underline-offset-2 mx-1">
            庭木の害虫と病気の見分け方
          </Link>
          、高所作業で注意すべき状態は
          <Link href="/guide/storm-care/" className="text-primary underline underline-offset-2 mx-1">
            台風・強風に備える庭木の点検
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="bv-worse" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          状況を悪化させる対処
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          次の対処だけで終えると、竹が再び生えてきたり、本数が増えたりする場合があります。
        </p>
        <div className="space-y-4">
          {makeWorse.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          防草シートなど地面を覆う対処の選び方は
          <Link href="/guide/weed-control/" className="text-primary underline underline-offset-2 mx-1">
            庭の雑草対策の選び方
          </Link>
          で解説しています。掘り上げたものの処分方法は
          <Link href="/guide/green-waste/" className="text-primary underline underline-offset-2 mx-1">
            剪定枝・刈った草の処分方法
          </Link>
          をご参照ください。
        </p>
      </section>

      <section id="bv-ask" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          業者に相談する際に伝える事項
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          外見上の範囲だけでは、必要な作業は決まりません。次の四点を伝えると、相談が具体的になります。
        </p>
        <ol className="space-y-4">
          {askItems.map((x, i) => (
            <li key={x.h} className="flex items-start gap-3">
              <span className="mono text-primary flex-shrink-0 mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-bold text-text-primary mb-1">{x.h}</h3>
                <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          根と構造物の関係は
          <Link href="/guide/tree-roots/" className="text-primary underline underline-offset-2 mx-1">
            庭木の根が塀・舗装・排水に影響しているとき
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="bv-faq" className="scroll-mt-20 mb-12">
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

      <section id="bv-sources" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          本ページで参照した公的機関の資料
        </h2>
        <ul className="space-y-3">
          {sources.map((x) => (
            <li key={x.url} className="rounded-2xl border border-border bg-surface-alt p-4">
              <p className="text-sm text-text-muted mb-1">{x.org}</p>
              <a
                href={x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-primary underline underline-offset-2"
              >
                「{x.title.replace(/（[^（）]*）$/, "")}」
                {x.title.match(/（[^（）]*）$/)?.[0] ?? ""}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          関連ページ
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { href: "/guide/weed-control/", label: "庭の雑草対策の選び方" },
            { href: "/guide/tree-roots/", label: "庭木の根が塀・舗装・排水に影響しているとき" },
            { href: "/guide/neighbor-branch/", label: "隣家にはみ出した庭木の枝と根" },
            { href: "/guide/green-waste/", label: "剪定枝・刈った草の処分方法" },
            { href: "/guide/stump-removal/", label: "伐採した木の切り株｜残す・抜根する・削る" },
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
          掘削作業となる場合は、地中の埋設物の確認が先に必要です。状態を伝えて相談することをおすすめします。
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
