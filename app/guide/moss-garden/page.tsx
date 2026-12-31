import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const PAGE_URL = "https://zouen-navi.com/guide/moss-garden/";
const UPDATED_LABEL = "2026年12月31日";
const UPDATED_ISO = "2026-12-31";
const TITLE = "苔のある庭の手入れ｜生育条件・水やり・清掃と、生えてほしくない場所の苔";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "苔のある庭の手入れの中心は、苔に当たる日の量を保つことと除草です。京都市の平安神宮神苑の苔を調べた信州大学の研究では、苔の分布は主に日射量、次いで雑草などの覆い具合で決まっていました。水やり、落ち葉の取り除き方、茶色くなった場合の確認点、業者への伝え方も整理します。",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description:
      "苔が育つ条件と消える条件、日常の手入れ、生えてほしくない場所の苔の扱いを整理しています。",
  },
};

const toc = [
  { id: "mg-condition", label: "苔が広がる場所と消えていく場所の違い" },
  { id: "mg-water", label: "水やりと水はけ" },
  { id: "mg-clean", label: "落ち葉と雑草を苔を傷めずに取り除く" },
  { id: "mg-brown", label: "茶色くなった・薄くなった場合の確認点" },
  { id: "mg-unwanted", label: "庭木の幹や通路に生える望まない苔" },
  { id: "mg-ask", label: "苔のある庭を業者に任せる際の伝え方" },
  { id: "mg-faq", label: "よくある質問" },
  { id: "mg-sources", label: "本ページで参照した資料" },
];

const conditions = [
  {
    h: "日の当たり方（周りの木の茂り方）",
    b: "平安神宮神苑の調査では、苔の種類ごとの分布をもっともよく説明したのは日射量で、日射量は周りの木の茂り方（開放地・疎生林・密生林）と結びついていました。木の少ない明るい場所にはエゾスナゴケ・ハイゴケ・ウマスギゴケが、木の茂った場所にはコバノチョウチンゴケ・アカイチイゴケが多く、同じ庭でも明るさによって育つ苔の種類が異なります。",
  },
  {
    h: "乾きやすさ",
    b: "同じ調査では、苔の上での水分の蒸発量が日射量と強く連動していました。論文は、光の条件は苔の分布と関わる空気中の湿度の条件とも相関が高く、苔の生育環境を総合的に表す指標になっていると考察しています。上の枝を減らして日当たりが変わると、明るさと同時に乾きやすさも変わるということです。",
  },
  {
    h: "雑草の覆い具合",
    b: "分布を決める2番目の要因は、雑草などの草本の覆い具合で、除草などの管理の頻度と関連していました。エダツヤゴケやクサゴケは地面に密着して低く育つため、草に覆われる影響を受けやすいと推察されており、論文はこれらの苔の維持には除草などの管理が必要としています。",
  },
  {
    h: "踏みつけ",
    b: "調査地はコケ地への立ち入りが制限された日本庭園で、論文は、踏みつけや撹乱の影響が小さかったため、相対的に光の条件の影響が大きくなったと考察しています。人が通る家庭の庭は、この点で調査地と条件が異なります。",
  },
];

const waterItems = [
  {
    h: "地面の水はけを先に整える",
    b: "新潟県都市緑花センターは、スギゴケの一部が枯れて補植したいという相談に対し、スギゴケには排水の良い地面が最も大切なので、まず地面を整えるよう答えています。水がたまる場所では、水やりの回数を増やす前に、水の流れと地面の状態を確かめてください。",
  },
  {
    h: "空気の乾く場所に注意する",
    b: "同センターは、茶色に変わったスギゴケについての回答で、空気が乾く所は良くないとしています。平安神宮神苑の調査では、苔の上での水分の蒸発量は日射量と強く連動していました。水やりが足りているかは庭全体で一律に判断せず、日の当たる場所と木の陰とで分けて確かめてください。",
  },
  {
    h: "張ったばかりの苔は施工業者に確認する",
    b: "水やりの頻度と、続ける期間は、苔の種類と場所を伝えたうえで、施工した業者に確認してください。",
  },
];

const cleanItems = [
  {
    h: "落ち葉は苔を引っかけないように取り除く",
    b: "手で拾う、柔らかいほうきで軽く掃くなど、苔を引っかけない方法で、厚く積もる前に取り除きます。落ち葉の多い時期の段取りや、集めた落ち葉の扱いは、落ち葉のページで解説しています。",
  },
  {
    h: "雑草を取り除く",
    b: "平安神宮神苑の調査では、雑草などの草本の覆い具合が、日射量に次いで苔の分布を決める要因でした。エダツヤゴケやクサゴケのように地面に密着して低く育つ苔の維持には、除草などの管理が必要とされています。抜いた後に苔が浮いた場合は、手のひらで軽く押さえて土に戻します。",
  },
  {
    h: "苔の近くで除草剤を使用する場合は表示を確認する",
    b: "苔の庭やその周辺で除草剤を使用する場合は、製品の表示で、使用してよい場所と対象をご確認ください。雑草対策全般の選び方は、雑草対策のページで解説しています。",
  },
];

const brownItems = [
  {
    h: "スギゴケが茶色や黒褐色に変わっていないか",
    b: "新潟県都市緑花センターは、茶色に変わったスギゴケについて、回復の可能性はあまり考えられないと答えています。黒褐色に枯れた部分がある庭の相談では、確かめる点として、土質と排水が良かったか、その部分だけ空気中の湿度が特に少なくなかったかを挙げています。",
  },
  {
    h: "周囲の木を剪定・伐採していないか",
    b: "信州大学の研究は、木の茂った場所に生えるコバノチョウチンゴケやアカイチイゴケは、上の枝を開くと生育環境が悪くなる可能性があるとしています。苔が弱り始めた時期と、剪定や伐採の時期が重なっていないかを振り返ります。",
  },
  {
    h: "水がたまっていないか",
    b: "雨の後に水が残る場所と、傷んでいる範囲が重なっていないかを確認します。スギゴケの補植について、同センターは、地面を整えた後に播きゴケを試すよう勧めています。",
  },
  {
    h: "人や動物が通っていないか",
    b: "傷んだ部分が通り道と重なっていないか、掘り返した跡がないかを確認します。動物の痕跡の見分け方は、庭に来る動物のページで解説しています。",
  },
];

const unwantedItems = [
  {
    h: "庭木の幹に付いた苔",
    b: "新潟県都市緑花センターは、植えて10年ほどのハナミズキの幹に苔がびっしり付いたという相談に対し、苔によって木の生育が害されるような直接の被害は考えられないと答えています。長い苔は指先で取り除くとよいものの、強くこすって樹皮を傷めないよう注意が必要です。",
  },
  {
    h: "水はけを良くして生えにくくする",
    b: "同じ回答は、地面、特に表面の水はけを良くすると、苔の生育が自然に抑えられるとの見方を示しています。苔を取り除く作業とあわせて、雨の後に水が残る場所がないかを確かめてください。",
  },
  {
    h: "通路や階段、飛び石の苔",
    b: "人が歩く面に付いた苔は、転倒を防ぐため、観賞する苔とは分けて取り除きます。デッキブラシなどでこすって落とし、高圧洗浄機を使う場合は、表面の仕上げや目地の材質に使えるかを先に確認してください。",
  },
  {
    h: "薬剤を使用する場合",
    b: "苔を枯らす製品を使用する場合は、使用できる場所と対象、周囲の植物への注意事項を製品の表示でご確認ください。残したい苔や庭木の近くでは、薬剤が流れ込まないかも確かめます。住宅地で薬剤を使用する際の注意は、薬剤散布のページで解説しています。",
  },
];

const askItems = [
  {
    h: "手入れか張り直しかを区別して伝える",
    b: "今ある苔を維持したいのか、傷んだ範囲を新しく張り直したいのか、庭の一部を苔のある場所に作り変えたいのかによって、依頼する内容が変わります。今ある苔を維持したい場合、前述の信州大学の研究が管理の着眼点として示しているのは、周囲の木の管理による日射量の調整と、除草による草本（雑草など）の抑制の2点です。新しく作る場合の考え方は、和庭園のページで解説しています。",
  },
  {
    h: "周囲の木を剪定する際は苔について先に伝える",
    b: "同じ研究は、木の管理は苔の分布に大きな影響を与えるため特に慎重に行う必要があるとしています。明るい場所に生えるエゾスナゴケ・ハイゴケ・ウマスギゴケには剪定などで光の環境を保つことが必要とする一方、木の茂った場所に生えるコバノチョウチンゴケ・アカイチイゴケは、上の枝を開くと生育環境が悪くなる可能性があるとしています。苔を残したい範囲がある場合は、作業前にその範囲を伝え、上の枝をどこまで減らすかを業者とともに決めてください。剪定した枝の置き場所や作業中の通り道も、苔の上を避けるよう相談しておくことをおすすめします。",
  },
  {
    h: "弱った原因についての見解を確認する",
    b: "張り直しを依頼する前に、なぜその範囲が弱ったのかについて業者の見解を確認し、原因への対処も行うかどうかを決めます。前述の研究では、苔の種類ごとの分布は主に日射量、次いで雑草などの覆い具合で決まっていました。上の木の剪定・伐採で明るさが変わっていないか、雑草に覆われていないかも、あわせて確認してください。",
  },
  {
    h: "張った後の手入れを確認する",
    b: "新しく張った苔の水やりの期間や頻度、踏まないようにする期間など、張った後に何に注意すればよいかは、作業を依頼する際に施工する業者に確認しておきます。植栽後の保証やアフターサービスの有無と内容も、依頼前に確認してください。",
  },
];

const faqs = [
  {
    q: "苔が茶色くなりました。枯れてしまったのでしょうか。",
    a: "スギゴケの場合、新潟県都市緑花センターは、茶色に変わった所が回復する可能性はあまり考えられないと答えています。補植する前に、水はけの良い地面になっているか、その部分だけ空気が乾きやすくなっていないかを確かめてください。同センターは、地面を整えた後に播きゴケを試すよう勧めています。",
  },
  {
    q: "苔の上の落ち葉を取るのに、熊手を使ってもよいですか。",
    a: "苔を引っかけないよう、手で拾う、柔らかいほうきで軽く掃くといった方法をおすすめします。落ち葉の多い時期は、厚く積もる前に取り除いてください。",
  },
  {
    q: "玄関までのアプローチの苔で滑りそうです。どうすればよいですか。",
    a: "人が歩く面の苔は、転倒を防ぐため早めに取り除いてください。デッキブラシなどでこすって落とし、高圧洗浄機を使う場合は、表面や目地の材質に使えるかを先に確認します。雨の後に水が残る場所があれば、水はけもあわせて見直してください。",
  },
  {
    q: "庭木の剪定を頼むと、苔に影響しますか。",
    a: "影響することがあります。前述の信州大学の研究では、苔の上での水分の蒸発量が日射量と強く連動しており、木の茂った場所に生えるコバノチョウチンゴケやアカイチイゴケは、上の枝を開くと生育環境が悪くなる可能性があるとされています。一方、明るい場所に生えるエゾスナゴケ・ハイゴケ・ウマスギゴケには、剪定などで光の環境を保つことが必要とされています。苔を残したい範囲がある場合は、作業前に伝え、その上の枝をどこまで減らすかを業者とともに決めてください。剪定した枝の置き場所や、作業中に苔の上を歩かないことも、あわせて相談しておくことをおすすめします。",
  },
  {
    q: "苔は踏んでも大丈夫ですか。",
    a: "苔を残したい場所は、踏まない形にすることをおすすめします。信州大学の研究の調査地は、コケ地への立ち入りが制限された日本庭園でした。苔の中を通る必要がある場合は、飛び石や敷材で歩く場所を決めてください。",
  },
  {
    q: "庭木の幹に苔が生えています。木に悪い影響はありますか。",
    a: "新潟県都市緑花センターは、ハナミズキの幹に苔がびっしり付いたという相談に対し、苔によって木の生育が害されるような直接の被害は考えられないと答えています。取り除く場合は、長いものを指先で取り、強くこすって樹皮を傷めないようにしてください。",
  },
];

export default function MossGardenPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: TITLE,
        description:
          "苔が育つ条件と消える条件、水やり、落ち葉や雑草の取り除き方、望まない場所の苔の扱い、業者に依頼する際の伝え方を整理しています。",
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

      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "苔のある庭の手入れ" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">庭づくりガイド</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">{TITLE}</h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={UPDATED_ISO}>最終更新：{UPDATED_LABEL}</time>
          <span className="w-px h-3 bg-border" />
          <span>造園ナビ編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-primary font-medium mb-4">
          苔のある庭の手入れの中心は、苔に当たる日の量を保つことと、雑草を取り除くことです。信州大学農学部の研究（大石善隆、2011年）は、京都市の平安神宮神苑（日本庭園）で地面に生える主な苔9種を調べ、種類ごとの分布は主に日射量で、次いで草本（雑草など）の覆い具合で決まっていたとして、樹木の管理による日射量の調整と、除草による草本の抑制に着目した管理の方法を示しています。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary mb-4">
          同じ研究は、明るい場所や木のまばらな場所に生えるエゾスナゴケ・ハイゴケ・ウマスギゴケには、育った木の刈り込みや剪定で光の環境を保つことが必要とする一方、木の茂った場所に生えるコバノチョウチンゴケやアカイチイゴケは、上の枝を開くと生育環境が悪くなる可能性があるとしています。苔の種類によって合う明るさが異なるため、周囲の木を剪定・伐採する前に、残したい苔の範囲と種類を確かめてください。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary mb-4">
          水はけと空気の湿り気も確かめます。新潟県都市緑花センターは、スギゴケには排水の良い地面が最も大切で、空気の乾く所は良くないと答えています。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary">
          本ページでは、苔が広がる場所と消えていく場所の違い、水やり、落ち葉や雑草の取り除き方、茶色くなった場合の確認点、庭木の幹や通路に付く望まない苔の扱いと、業者に依頼する際の伝え方を整理します。苔の種類ごとの詳細な育て方や、張り替えの費用は扱いません。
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

      <section id="mg-condition" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          苔が広がる場所と消えていく場所の違い
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          京都市の平安神宮神苑で庭の苔を調べた信州大学の研究（大石善隆、2011年）は、苔の種類ごとの分布に、日射量と草本（雑草など）の覆い具合が強く影響していたとしています。研究の結果を、庭の条件ごとに整理します。
        </p>
        <ol className="space-y-4">
          {conditions.map((x, i) => (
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
          水が引かない場所の原因と対処は
          <Link href="/guide/drainage/" className="text-primary underline underline-offset-2 mx-1">
            庭の水はけが悪いときの原因と対処
          </Link>
          、日当たりの条件から植栽を検討する場合は
          <Link href="/plant/shade/" className="text-primary underline underline-offset-2 mx-1">
            日陰に強い庭木おすすめ
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="mg-water" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          水やりと水はけ
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          水やりの前に、水はけの良い地面になっているかと、空気が乾きやすい場所でないかを確かめます。
        </p>
        <div className="space-y-4">
          {waterItems.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          暑い時期の水やり全般は
          <Link href="/guide/summer-heat/" className="text-primary underline underline-offset-2 mx-1">
            夏の高温で庭木が傷むとき
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="mg-clean" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          落ち葉と雑草を苔を傷めずに取り除く
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          日常の手入れは、苔の上の落ち葉と、苔の間に生える雑草を取り除くことが中心です。苔ごと剥がさないように進めます。
        </p>
        <ol className="space-y-4">
          {cleanItems.map((x, i) => (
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
          落ち葉の多い時期の段取りと集めた後の扱いは
          <Link href="/guide/fallen-leaves/" className="text-primary underline underline-offset-2 mx-1">
            落ち葉が多い庭の手入れ
          </Link>
          、苔のない場所も含めた雑草対策の選び方は
          <Link href="/guide/weed-control/" className="text-primary underline underline-offset-2 mx-1">
            庭の雑草対策
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="mg-brown" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          茶色くなった・薄くなった場合の確認点
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          苔の色が変わった場合は、張り直しを検討する前に、次の四つの点を確認します。
        </p>
        <div className="space-y-4">
          {brownItems.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          動物の痕跡の見分け方は
          <Link href="/guide/garden-animals/" className="text-primary underline underline-offset-2 mx-1">
            庭に来る動物
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="mg-unwanted" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          庭木の幹や通路に生える望まない苔
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          生えてほしくない場所の苔は、庭木の幹に付いたものと、人が歩く場所に付いたものとで、扱いを分けます。
        </p>
        <div className="space-y-4">
          {unwantedItems.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          住宅地で薬剤を使用する、または散布を依頼する際の注意は
          <Link href="/guide/spraying/" className="text-primary underline underline-offset-2 mx-1">
            住宅地で薬剤散布をするとき
          </Link>
          、ブラシや高圧洗浄機を使用する作業の安全面は
          <Link href="/guide/garden-safety/" className="text-primary underline underline-offset-2 mx-1">
            庭作業の事故を防ぐ
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="mg-ask" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          苔のある庭を業者に任せる際の伝え方
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          苔そのものの手入れだけでなく、周囲の木の剪定や庭の手直しを依頼する場合も、残したい苔があることを先に伝えておきます。
        </p>
        <div className="space-y-4">
          {askItems.map((x) => (
            <div key={x.h} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{x.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          苔を含む和風の庭をつくる場合は
          <Link href="/service/japanese-garden/" className="text-primary underline underline-offset-2 mx-1">
            和庭園の作り方
          </Link>
          、定期的な手入れをまとめて依頼する場合は
          <Link href="/service/maintenance/" className="text-primary underline underline-offset-2 mx-1">
            庭木の年間メンテナンスカレンダー
          </Link>
          、費用の考え方は
          <Link href="/cost/price/" className="text-primary underline underline-offset-2 mx-1">
            庭工事の料金相場
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="mg-faq" className="scroll-mt-20 mb-12">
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

      <section id="mg-sources" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          本ページで参照した資料
        </h2>
        <ul className="space-y-2 text-sm text-text-secondary list-disc list-inside">
          <li>
            <a
              href="https://soar-ir.repo.nii.ac.jp/record/10472/files/Agriculture47-05.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              大石善隆「日本庭園における地生蘚苔類の管理手法」信州大学農学部紀要 第47巻第1・2号（2011年）（PDF）
            </a>
            （2026年12月12日確認）
          </li>
          <li>
            <a
              href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=351"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              公益財団法人 新潟県都市緑花センター「植物Q&amp;Aシステム　スギゴケ」
            </a>
            （2026年12月31日確認）
          </li>
          <li>
            <a
              href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=503"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              公益財団法人 新潟県都市緑花センター「植物Q&amp;Aシステム　ハナミズキ」
            </a>
            （2026年12月31日確認）
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          関連ページ
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { href: "/guide/fallen-leaves/", label: "落ち葉が多い庭の手入れ" },
            { href: "/guide/drainage/", label: "庭の水はけが悪いときの原因と対処" },
            { href: "/guide/weed-control/", label: "庭の雑草対策" },
            { href: "/service/japanese-garden/", label: "和庭園の作り方" },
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
          周囲の木の剪定や庭の手直しを依頼する際は、残したい苔の範囲を事前に伝えておくと、仕上がりの認識の相違を防げます。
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
