import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const PAGE_URL = "https://zouen-navi.com/guide/transplant/";
const UPDATED_LABEL = "2026年12月30日";
const UPDATED_ISO = "2026-12-30";
const TITLE = "庭木の移植・植え替え｜移植するかどうかの判断と、根回しから活着までの手順";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "庭木を移植したくなるのは、多くの場合、木ではなく周囲の環境が変わった場合です。移植以外の選択肢、木の大きさによって異なる難易度、時期の考え方、根回しという準備、掘り上げと根鉢、植栽後の支柱と水やり、活着しない場合があるという前提までを整理します。",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description:
      "庭木を移植するかどうかの判断と、時期・根回し・掘り上げ・植栽後の管理を整理しています。",
  },
};

const toc = [
  { id: "tp-why", label: "移植を検討するのは、木ではなく周囲が変わった場合です" },
  { id: "tp-alt", label: "移植以外の選択肢を先に検討する" },
  { id: "tp-size", label: "木の大きさによって作業の内容が大きく異なります" },
  { id: "tp-timing", label: "時期の考え方と、急いではいけない理由" },
  { id: "tp-work", label: "根回し・掘り上げ・運搬で起きていること" },
  { id: "tp-after", label: "植栽後の一年間が重要です" },
  { id: "tp-warranty", label: "枯れた場合の扱いは、移植と新植で異なります" },
  { id: "tp-scope", label: "自分で行える範囲と業者に任せる範囲" },
  { id: "tp-faq", label: "よくある質問" },
];

const movingReasons = [
  {
    h: "大きくなりすぎた",
    b: "植栽時の大きさで場所を決めていると、数年後に収まらなくなります。ただし、「大きすぎる」ことが理由の場合、移植先でも同じことが起こります。移植先で最終的にどの程度の大きさになるかを見込まないと、数年後に再び同じ問題が生じます。",
  },
  {
    h: "日が当たらなくなった",
    b: "隣に建物が建った、庭の別の木が成長して影になった、住宅を増築したといった、木自体は変わっていないのに条件のみが変わった状態です。この場合は、影を作っている側を整理すれば解決することもあります。",
  },
  {
    h: "建物や塀に近すぎる",
    b: "幹が太るにつれて、基礎や塀、配管との距離が問題になります。枝が屋根に接触する、根が舗装を持ち上げる、壁が乾かないなど、構造物に影響が出ている場合は、切り詰めるだけでは解決せず、移植するか、残さないかの判断になります。",
  },
  {
    h: "新築や外構工事の支障となる",
    b: "駐車場を設ける、配管を通す、塀を新しくするといった工事の都合で移植する場合は、工程に合わせた期限が先に決まります。時期を選べないという点が、他の場面と大きく異なります。",
  },
  {
    h: "記念樹を移したい",
    b: "転居先へ移す、実家の木を移すなど、判断の基準が庭の条件ではなく、その木そのものになる場面です。この場合でも、大きさと時期の制約は同様に適用されます。移植が可能かどうかを先に確認してもらってから、日程を検討することになります。",
  },
];

const alternatives = [
  {
    h: "切り詰めてその場に残す",
    b: "大きさが理由であれば、最初に検討すべき選択肢です。ただし、一度の剪定で済むのか、剪定し続けることになるのかは別の問題です。毎年強く剪定しなければ収まらない状態であれば、根本的には場所が適していません。",
  },
  {
    h: "周囲を変える",
    b: "影を作っている木を整理する、塀の位置を見直す、通路の取り方を変えるなど、変更するのは木に限りません。周囲を変える方法であれば、木の根を切らずに済みます。",
  },
  {
    h: "移植せずに扱い方を変える",
    b: "構造物に近いことが理由であっても、根の影響がどこまで及んでいるかによっては、経過を見ながら維持できる場合があります。反対に、すでに舗装や基礎に影響が出ている場合は、待つほど選択肢が減ります。専門的な判断が必要な領域であるため、判断を急がず一度確認を依頼してください。",
  },
  {
    h: "残さずに植え替える",
    b: "移植するより、その木を断念して別の木を植えるほうが、結果的に良い場合があります。移植した木が活着しないこともあるためです。思い入れがない木であれば、この選択肢も検討してください。",
  },
];

const sizeItems = [
  {
    h: "人力で移植できる大きさ",
    b: "植えて間もない木、低木、根がまだ広がっていない木であれば、掘り上げて運び、植え直すという流れを依頼者自身でも計画できます。根を付けた土の塊（根鉢）を、崩さずに持ち上げて運べるかどうかで判断します。",
  },
  {
    h: "人力では移植できない大きさ",
    b: "根を付けたまま掘り上げると、土を含んだ塊がかなりの重さになります。持ち上げられるかどうかのみで判断すると、途中で移動できなくなり、根が露出したまま時間が経過するという最も望ましくない状態になります。持ち上げられるか自信がない時点で、業者に相談すべき対象です。",
  },
  {
    h: "重機や車両が必要になる場面",
    b: "掘り上げにも運搬にも機械が必要な大きさがあります。この場合に重要なのは、木の大きさより、機械が庭まで入れるかどうかです。門の幅、通路の幅、地盤の強さ、電線の高さを確認します。入れない場合は手作業となり、段取りそのものが変わります。",
  },
  {
    h: "道路や隣地を使用する場面",
    b: "車両を道路に停める、クレーンで越して運ぶ、隣地を通行させてもらうといった段階になると、手続きや近隣への説明が先に必要となります。作業そのものより、これらの段取りに日数がかかります。移植すると決めた時点で相談を始めてください。",
  },
];

const timingItems = [
  {
    h: "適期は樹種の区分で分かれます",
    b: "本ページの冒頭で紹介した資料では、落葉樹・針葉樹・常緑広葉樹で適期が異なります。庭の木がどの区分に当たるかを先に確かめ、分からない場合は木の写真を業者に見せて確認してから日程を決めてください。",
  },
  {
    h: "時期のほかに、土質と木の状態も考慮します",
    b: "国土交通省の「公園緑地工事共通仕様書」（令和6年5月）は、掘り取る前に、時期・土質・樹種・樹木の生育の状態を考慮して、枝葉を適度に切り詰めるか、枝透かしや摘葉を行うとしています。同じ樹種でも、庭の土や木の状態によって準備の内容が変わるため、現地で確認を受けてください。",
  },
  {
    h: "工事の都合で時期を選べない場合",
    b: "外構や建築の工程に合わせる場合、適期を待てないことがあります。その場合は、一時的に別の場所へ仮植えして時期を待てるか、仮植えの場所と期間、その間の水やりを誰が行うかを業者に確認してください。",
  },
];

const workItems = [
  {
    h: "根回しとは、移植の前に行う根の準備です",
    b: "国土交通省の「公園緑地工事共通仕様書」では、根回しは樹種と移植の予定時期を十分に考慮して行います。一部の太い根は切断せずに残し、適切な幅で形成層まで環状に皮をはぎ取ります（環状はく皮）。その後、根鉢の周りを埋め戻して十分に水を与え、必要に応じて枝透かし・摘葉・支柱の取付けを行います。",
  },
  {
    h: "根回しの時期は、移植の予定から逆算して決めます",
    b: "同仕様書の根回しの項には、何か月前に行うという数字は書かれておらず、樹種と移植の予定時期を考慮するとされています。移植したい時期が決まっている場合は、根回しが必要な木か、必要な場合はいつ行うかを、早めに業者へ確認してください。",
  },
  {
    h: "掘り上げでは、根鉢を崩さず細い根を残します",
    b: "根鉢は、移植の際に掘り上げる、根を含んだ土のまとまりです。同仕様書では、鉢を付ける必要のある樹種は、木に応じた根鉢の大きさに垂直に掘り下げ、底に丸みをつけて掘り取ります。鉢を付ける必要のない樹種は、鉢より大きめに掘り下げ、細い根が十分に付くようにします。「公共建築工事標準仕様書」（令和7年版）も、太い根は根鉢よりやや長めに切り取り、細い根が密生している部分は残すよう努め、わら縄やこもなどで堅固に根巻きをするとしています。",
  },
  {
    h: "運搬では、枝幹の損傷・鉢崩れ・乾燥を防ぎます",
    b: "「公共建築工事標準仕様書」では、枝や幹の損傷、鉢崩れ、乾燥がないように保護したうえで、直ちに移植場所へ運ぶとしています。「公園緑地工事共通仕様書」では、やむを得ずその日のうちに植えられない木は、仮植えするか、根の部分に土をかぶせて木全体をシートなどで覆い、乾燥や凍結を防ぎます。木を吊り上げるときは、幹だけでなく根鉢も保護します。移植先の植え穴は、掘り上げる前に用意しておくと待ち時間を減らせます。",
  },
];

const afterItems = [
  {
    h: "支柱は、ぐらつきのないように設置します",
    b: "「公園緑地工事共通仕様書」では、支柱はぐらつきのないように設置し、幹と支柱の取付け部には杉皮などを巻き、しゅろ縄で動かないように結束します。「公共建築工事標準仕様書」には、支柱の形として、添え柱形・鳥居形・八ッ掛け形・布掛け形・ワイヤ掛け形・地下埋設形が挙げられています。",
  },
  {
    h: "植え付けでは、水を使って根の周りの隙間を埋めます",
    b: "「公園緑地工事共通仕様書」では、水極め（みずぎめ）の際に、木の棒などでつつきながら、根の周りに隙間ができないように土を流し込みます。埋め戻した後は、根元の周囲に水鉢（水をためるくぼみ）を切り、十分に水を与えて仕上げます。根の付け根の最上端が土に隠れる程度の高さに調整し、深植えは避けるとしています。",
  },
  {
    h: "枝葉を減らす作業は、掘り取る前に行います",
    b: "「公共建築工事標準仕様書」では、掘り取りに先立ち、樹種に応じて枝抜きや摘葉を行い、仮支柱を取り付けるなどの養生をするとしています。どの枝をどの程度減らすかは木によって異なるため、移植後の樹形がどう変わるかを作業の前に業者へ確認してください。",
  },
  {
    h: "最初の一年間は変化を確認する",
    b: "葉の色、新しい芽の出方、枝先の枯れ込みを確認します。芽が動かない、枝先から枯れてくるなどの変化に気づいたら、写真を撮り、作業をした業者に早めに相談してください。植えた日と水やりの記録を残しておくと、状況を説明しやすくなります。",
  },
];

const scopeItems = [
  {
    h: "自分で行える範囲",
    b: "植えて間もない低木や、根がまだ広がっていない木が対象です。移植先の植え穴を先に掘っておく、土を用意しておく、水やりを継続するといった、準備と植栽後の管理は依頼者側で行える部分が多く、これらを担うと依頼する範囲が減ります。",
  },
  {
    h: "業者に任せたほうがよい範囲",
    b: "持ち上げられるか分からない大きさ、根回しの要否と時期の判断、根鉢を崩さずに巻き固める作業、機械や車両が必要な搬出が該当します。途中で作業が止まると木が傷むため、着手前に最後まで完遂できるかを確認しておく必要があります。高所の枝を剪定する作業にも、移植とは別の危険があります。",
  },
  {
    h: "活着しない場合があるという前提",
    b: "根を切って移動する以上、活着しないことがあります。「必ず活着する」という前提で進めないほうが、判断を誤りません。植栽後に枯れた場合の扱いは業者ごとに異なるため、依頼前に確認しておくべき項目です。",
  },
  {
    h: "確認を依頼する際に伝える事項",
    b: "いつ植えた木か、これまでどの程度の間隔で手入れしてきたか、移植先はどこか、いつまでに移植したいかの四点を伝えると、根回しの要否、時期の調整の可否、機械の搬入の可否について、現地で判断してもらえます。",
  },
];

const warrantyRows = [
  ["対象", "今ある木を別の場所へ移す", "新しい木を植える"],
  ["期間", "引渡しの日から1年（特記がない場合）", "引渡しの日から1年（特記がない場合）"],
  [
    "期間内に枯れた場合",
    "直ちに伐採・抜根し、良質土で埋め戻して整地する",
    "同等以上の木を植え直し、取り除いた木を処分する（天災その他やむを得ないと認められる場合を除く）",
  ],
];

const sources = [
  {
    name: "国土交通省 都市局 公園緑地・景観課「公園緑地工事共通仕様書」（令和6年5月・PDF。第4節 移植工）",
    url: "https://www.mlit.go.jp/toshi/park/content/001742862.pdf",
  },
  {
    name: "国土交通省 大臣官房官庁営繕部「公共建築工事標準仕様書（建築工事編）令和7年版」（PDF。23章3節 植樹）",
    url: "https://www.mlit.go.jp/gobuild/content/001888816.pdf",
  },
];

const faqs = [
  {
    q: "移植と植え替えは、何が違うのですか。",
    a: "本ページでは、同じ木を別の場所に移すことを移植、その木を断念して別の木を植え直すことを植え替えとして扱っています。相談の場面では両方が混同して使われるため、「この木を移したいのか」「この場所に別の木を植えたいのか」を明確にしておくと、提示される提案が意図と合います。国土交通省の仕様書でも、新しく木を植える「新植」と「移植」は分けて定められています。",
  },
  {
    q: "根回しをせずに、すぐ動かすことはできますか。",
    a: "木によって異なります。本ページの冒頭で紹介した資料では、大木・老木やクロマツ・アカマツ・ケヤキなどは根回しが必要、ウバメガシ・カシ・ツバキなどは枝葉の切り込みで移植しやすいとしています。根回しの要否は、樹種、木の大きさ、移植したい時期を伝えて、現地で確認を受けてください。",
  },
  {
    q: "どのくらいの大きさまでなら、自分で移せますか。",
    a: "高さだけでは決められません。根を付けた土の塊（根鉢）を、崩さずに持ち上げて運べるかどうかで判断します。国土交通省の「公共建築工事標準仕様書」では、根鉢は樹木の特性に応じた大きさに掘り出し、わら縄やこもなどで堅固に根巻きをするとしています。持ち上げられるか自信がない場合は、掘り始める前に業者へ相談してください。",
  },
  {
    q: "移したあと、枯れてしまうことはありますか。",
    a: "あります。国土交通省の「公共建築工事標準仕様書」にも、移植した木が枯れた場合の処置が定められており、処置を行う期間は、特に定めがなければ引渡しの日から1年です。これは公共建築の工事に向けた定めのため、家庭の庭では、枯れた場合の扱いと期間を契約の前に業者へ確認してください。",
  },
  {
    q: "木を動かすより、切ってしまったほうがよい場合はありますか。",
    a: "あります。建物や塀に影響が出ていて移植先も確保できない場合、大きくて移植の段取りが現実的でない場合、特に思い入れがない場合などです。無理に移植して活着しなければ、手間のみが残ります。残さないと決めた場合の考え方は、伐採のページで解説しています。",
  },
];

export default function TransplantPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: TITLE,
        description:
          "庭木を移植するかどうかの判断、時期の考え方、根回しと掘り上げ、植栽後の管理までを整理しています。",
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

      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "庭木の移植・植え替え" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">庭づくりガイド</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">{TITLE}</h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={UPDATED_ISO}>最終更新：{UPDATED_LABEL}</time>
          <span className="w-px h-3 bg-border" />
          <span>造園ナビ編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          庭木を移植する時期の目安は樹種で異なります。徳島県の資料「緑化樹の生産について」では、落葉樹（ケヤキ・カエデ類など）は秋の落葉後から12月中旬までと、2月中旬から3月下旬まで（自然に落葉してから翌春の発芽の少し前まで）が適期とされています。
          マツ・スギなどの針葉樹は2月下旬から4月下旬が最もよく、それ以外では梅雨の間か9月中旬から10月下旬、ウバメガシ・モチ・ヤマモモなどの常緑広葉樹は春が最適とされています。
          同資料は、移植するときは根回しと枝葉の切り込みをするとし、大木・老木やクロマツ・アカマツ・ケヤキなどは根回しが必要、ウバメガシ・カシ・ツバキなどは枝葉の切り込みで移植しやすいとしています（
          <a href="https://www.pref.tokushima.lg.jp/file/attachment/436103.pdf" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">徳島県「緑化樹の生産について」（PDF）</a>
          を2026年11月27日に確認）。地域の気候によって時期は前後します。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary">
          庭木の移植は、地中に広がっている根を切り、土ごと持ち上げて、別の場所で再び根を張らせる作業です。そのため、「移植できますか」の前に「移植する必要がありますか」という問いを検討する必要があります。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary">
          本ページでは、移植を検討する場面と、移植以外の選択肢、木の大きさによって異なる難易度、時期の考え方、根回しという準備、掘り上げと運搬、植栽後の管理までを順に整理します。活着しない場合があるという前提も含めて解説します。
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

      <section id="tp-why" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          移植を検討するのは、木ではなく周囲が変わった場合です
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          場面によって、移植するかどうかの判断も、時期を選べるかどうかも変わります。まず、どの場面に該当するかをご確認ください。
        </p>
        <div className="space-y-4">
          {movingReasons.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          根が舗装や基礎に影響しているかどうかの見方は
          <Link href="/guide/tree-roots/" className="text-primary underline underline-offset-2 mx-1">
            庭木の根と構造物
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="tp-alt" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          移植以外の選択肢を先に検討する
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          移植を決める前に、次の四つを比較してください。検討したうえで移植するのと、他の選択肢を考えずに移植するのとでは、後の納得感が異なります。
        </p>
        <ol className="space-y-4">
          {alternatives.map((x, i) => (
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
          残さないと決めた場合の進め方は
          <Link href="/service/felling/" className="text-primary underline underline-offset-2 mx-1">
            庭木の伐採
          </Link>
          、植え直す木を選び直す場合は
          <Link href="/plant/symbol-tree/" className="text-primary underline underline-offset-2 mx-1">
            シンボルツリーの選び方
          </Link>
          と
          <Link href="/plant/low-maintenance/" className="text-primary underline underline-offset-2 mx-1">
            手入れが容易な庭木のおすすめ
          </Link>
          をご参照ください。
        </p>
      </section>

      <section id="tp-size" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          木の大きさによって作業の内容が大きく異なります
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          同じ「移植」でも、必要な人手や機械、段取りは、根鉢の重さと庭までの経路によって変わります。
        </p>
        <div className="space-y-4">
          {sizeItems.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          庭までの経路の確認方法は
          <Link href="/area/tokyo/" className="text-primary underline underline-offset-2 mx-1">
            狭小地・搬出経路を考慮した業者選び
          </Link>
          、費用の目安は
          <Link href="/cost/price/" className="text-primary underline underline-offset-2 mx-1">
            庭工事の料金相場
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="tp-timing" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          時期の考え方と、急いではいけない理由
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          適期は樹種と地域によって異なるため、ここでは考え方のみを示します。日程を決める前に、その木について確認してください。
        </p>
        <ol className="space-y-4">
          {timingItems.map((x, i) => (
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
          年間の作業計画は
          <Link href="/service/maintenance/" className="text-primary underline underline-offset-2 mx-1">
            庭木の年間メンテナンスカレンダー
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="tp-work" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          根回し・掘り上げ・運搬で起きていること
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          業者に任せる場合でも、作業内容を把握していると、日程の相談を円滑に進められます。
        </p>
        <ol className="space-y-4">
          {workItems.map((x, i) => (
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
          掘り上げの際に出た土や、剪定した枝の処分は
          <Link href="/guide/green-waste/" className="text-primary underline underline-offset-2 mx-1">
            剪定枝・刈った草の処分方法
          </Link>
          で解説しています。移植先の土の状態が気になる場合は
          <Link href="/guide/drainage/" className="text-primary underline underline-offset-2 mx-1">
            庭の水はけが悪いときの原因と対処
          </Link>
          も事前にご確認ください。
        </p>
      </section>

      <section id="tp-after" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          植栽後の一年間が重要です
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          植え付けの方法と、植えた後の確認の要点をまとめます。
        </p>
        <div className="space-y-4">
          {afterItems.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          支柱と揺れへの備えは
          <Link href="/guide/storm-care/" className="text-primary underline underline-offset-2 mx-1">
            台風・強風に備える庭木の点検
          </Link>
          、乾燥する時期の水やりの方法は
          <Link href="/guide/summer-heat/" className="text-primary underline underline-offset-2 mx-1">
            夏の高温と水やり
          </Link>
          で解説しています。葉の様子に異常がある場合の見分け方は
          <Link href="/guide/pest-disease/" className="text-primary underline underline-offset-2 mx-1">
            庭木の害虫と病気の見分け方
          </Link>
          もあわせてご確認ください。
        </p>
      </section>

      <section id="tp-warranty" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          枯れた場合の扱いは、移植と新植で異なります
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          国土交通省の「公共建築工事標準仕様書」（令和7年版）は、移植した木と新しく植えた木について、枯れた場合の扱いを分けて定めています。
        </p>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr className="bg-surface-alt">
                {["項目", "移植（枯損処置）", "新植（枯補償）"].map((h) => (
                  <th key={h} className="text-left font-semibold text-text-primary px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {warrantyRows.map((row) => (
                <tr key={row[0]} className="border-t border-border align-top">
                  {row.map((c, i) => (
                    <td key={i} className={`px-4 py-3 leading-7 ${i === 0 ? "font-semibold text-text-primary whitespace-nowrap" : "text-text-secondary"}`}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          移植の欄に、同じ木を植え直すという定めはありません。この仕様書は公共建築の工事に向けたもので、家庭の庭の工事にそのまま適用されるものではないため、見積もりの段階で「枯れた場合に何をしてもらえるか」「いつまでが対象か」「水やりなどの条件はあるか」を確認し、書面に残してください。
        </p>
      </section>

      <section id="tp-scope" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          自分で行える範囲と業者に任せる範囲
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          すべてを依頼するか、すべてを自分で行うかの二択ではありません。準備と事後の管理を依頼者が担うと、依頼する範囲が変わります。
        </p>
        <div className="space-y-4">
          {scopeItems.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          自分で行う範囲の決め方は
          <Link href="/cost/diy/" className="text-primary underline underline-offset-2 mx-1">
            DIY庭づくりガイド
          </Link>
          、庭全体の配置から見直す場合は
          <Link href="/service/garden-design/" className="text-primary underline underline-offset-2 mx-1">
            庭のリフォーム・ガーデンデザイン
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="tp-faq" className="scroll-mt-20 mb-12">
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

      <section className="mb-10">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          出典
        </h2>
        <ul className="space-y-2 text-sm leading-7 text-text-secondary list-disc list-inside">
          {sources.map((x) => (
            <li key={x.url}>
              <a href={x.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                {x.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-7 text-text-secondary">
          2026年12月30日に確認し、内容を要約しています。樹種ごとの移植の時期は、本ページの冒頭に記載した徳島県の資料によります（2026年11月27日確認）。
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          関連ページ
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { href: "/service/felling/", label: "庭木の伐採" },
            { href: "/guide/tree-roots/", label: "庭木の根と構造物" },
            { href: "/service/garden-design/", label: "庭のリフォーム・ガーデンデザイン" },
            { href: "/plant/symbol-tree/", label: "シンボルツリーの選び方" },
            { href: "/guide/tree-planting/", label: "庭木を新しく植える" },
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
          移植できるかどうか、根回しが必要かどうかは、現地で木を確認しなければ判断できません。移植先と時期を添えて相談することをおすすめします。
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
