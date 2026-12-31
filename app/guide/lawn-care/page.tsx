import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import { DataTable, SourceList, type Source } from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/lawn-care/";
const UPDATED_LABEL = "2026年12月31日";
const UPDATED_ISO = "2026-12-31";
const H1 = "芝生の手入れガイド｜芝刈り・目土・エアレーションと年間の流れ";
const TITLE = "芝生の手入れ・メンテナンス｜芝刈りの頻度と高さ、目土・エアレーション・サッチングの時期";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "芝生の手入れは、芝刈り・目土入れ・エアレーション・サッチングの4つが中心です。芝刈りは1回に草丈の3分の1までが目安です。季節ごとの芝刈りの頻度と高さ、水やり、エアレーションの時期を、国土交通省と横浜市の資料をもとに整理します。",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description:
      "芝刈り・目土入れ・エアレーション・サッチングの意味と順序、季節ごとの手入れの流れを整理しています。",
  },
};

const toc = [
  { id: "lawn-basics", label: "芝生の手入れは4つの作業に分けられます" },
  { id: "lawn-types", label: "暖地型と寒地型で手入れの時期が異なります" },
  { id: "lawn-mowing", label: "芝刈りの考え方と高さの決め方" },
  { id: "lawn-freq", label: "芝刈りの頻度と高さの目安（季節別）" },
  { id: "lawn-season", label: "季節ごとの手入れの流れ" },
  { id: "lawn-trouble", label: "よくある失敗とその原因" },
  { id: "lawn-pro", label: "自分で行う範囲と、業者に任せたほうがよい範囲" },
  { id: "lawn-faq", label: "よくある質問" },
  { id: "lawn-sources", label: "本ページで参照した資料" },
];

const fourWorks = [
  {
    h: "芝刈り",
    b: "伸びた葉を刈って高さを揃える作業です。外観を整えるためだけでなく、刈ることで新しい芽が増え、密度が高まります。芝生の手入れの中で最も回数が多く、最も効果が分かりやすい作業でもあります。",
  },
  {
    h: "目土入れ",
    b: "芝の上から薄く土をかける作業です。地面の凹凸をならし、乾燥しやすい根元を保護し、新しい根が伸びる基盤をつくります。厚くかけすぎると葉が埋まって弱るため、葉先が見える程度にとどめるのが基本です。",
  },
  {
    h: "エアレーション",
    b: "芝生の地面に穴を開ける作業です。人が歩く庭の土は徐々に踏み固められ、水と空気が根まで届きにくくなります。穴を開けて通り道をつくり、そこへ目土を入れて埋め戻すと、根の伸びが回復します。",
  },
  {
    h: "サッチング",
    b: "芝の根元に溜まった枯れ葉や刈りかす（サッチ）をかき出す作業です。溜まったままだと水はけが悪くなり、病気や害虫の発生源にもなります。熊手やレーキでかき出して取り除きます。",
  },
];

const grassTypes = [
  {
    h: "暖地型（高麗芝・野芝・姫高麗芝など）",
    b: "気温が上がる季節に伸び、寒くなると葉が枯れて休眠し、地上部が茶色くなります。冬の茶色は枯死ではなく休眠であり、暖かくなれば再び緑になります。手入れが集中するのは生育期で、芝刈りの回数もこの時期に増えます。日本の住宅の庭で最も多く使用されている系統です。",
  },
  {
    h: "寒地型（ケンタッキーブルーグラス・ベントグラスなど）",
    b: "涼しい季節によく育ち、冬でも緑を保ちやすい一方、暑さと蒸れに弱い性質があります。真夏に傷みやすいため、夏をどのように越させるかが管理の要点となります。緑を保つ期間が長い分、水やりや病気への注意が増えます。",
  },
];

const freqRows = [
  ["3月〜5月", "10〜14日に1回以上", "25mm未満（4月から）"],
  ["梅雨の期間中", "週1回", "25mm未満"],
  ["梅雨明け〜9月前半", "5日に1回（月6回）", "25mm未満"],
  ["9月後半〜10月下旬", "週1回（月4回）。10月下旬ごろがその年の最後", "25mm以上35mm未満"],
  ["11月〜2月", "芝刈りの予定なし", "—"],
];

const levelRows = [
  ["しっかり（芝を健全に育て、見た目も整える）", "10回以上", "3〜8回", "500〜4,500円程度"],
  ["ほどほど（芝を主体に、雑草の混在を許す）", "5〜10回", "0〜1回", "100〜500円程度"],
  ["らくらく（芝と雑草が混在する草地）", "0〜4回", "0〜1回", "50〜100円程度"],
];

const sources: Source[] = [
  { org: "国土交通省", title: "芝生のチカラを活かしたまちのCOREのつくり方（令和2年3月・PDF）", url: "https://www.mlit.go.jp/toshi/park/content/001338582.pdf" },
  { org: "都市再生機構（国土交通省の会議資料）", title: "URにおける芝生広場の整備・利活用について（PDF）", url: "https://www.mlit.go.jp/toshi/park/content/001319448.pdf" },
  { org: "横浜市", title: "校庭・園庭芝生管理マニュアル 使われる草種、年間管理（PDF）", url: "https://www.city.yokohama.lg.jp/kurashi/machizukuri-kankyo/midori-koen/midori_up/3ryokuka/hoikuentouryokuka.files/0017_20240206.pdf" },
  { org: "横浜市", title: "校庭・園庭芝生管理マニュアル 管理作業の説明1（PDF）", url: "https://www.city.yokohama.lg.jp/kurashi/machizukuri-kankyo/midori-koen/midori_up/3ryokuka/hoikuentouryokuka.files/0018_20240206.pdf" },
  { org: "横浜市", title: "校庭・園庭芝生管理マニュアル 管理作業の説明2（PDF）", url: "https://www.city.yokohama.lg.jp/kurashi/machizukuri-kankyo/midori-koen/midori_up/3ryokuka/hoikuentouryokuka.files/0019_20240206.pdf" },
];

const seasonFlow = [
  {
    h: "芽吹く前（休眠から生育に移る時期）",
    b: "サッチングで根元をかき出し、地面の通気を確保します。凹凸が気になる場所には目土を入れてならします。この時期に準備をしておくと、生育期の伸びが揃います。",
  },
  {
    h: "生育が始まる時期",
    b: "芝刈りを始めます。最初は伸びた分を一度に刈らず、数回に分けて目標の高さに近づけます。エアレーションを行う場合はこの時期が適しています。穴を開けたら目土で埋め戻すところまでを一連の作業とお考えください。",
  },
  {
    h: "最も伸びる時期",
    b: "芝刈りの間隔が最も短くなります。刈る回数を減らそうとして一度に短く刈り込むと、かえって弱ります。水やりは回数を増やすよりも、一度に十分な量を与えて土の深くまで湿らせるほうが、根が深く伸びます。",
  },
  {
    h: "伸びが落ち着く時期",
    b: "芝刈りの間隔が空いてきます。落ち葉が積もると下の芝が蒸れるため、こまめに取り除きます。翌シーズンに向けて、傷んだ場所に目土を入れて整えておきます。",
  },
  {
    h: "休眠する時期",
    b: "暖地型は地上部が茶色くなり、作業はほとんど必要なくなります。踏み荒らさないことが最も重要な手入れです。この時期に植栽全体の計画を見直しておくと、次の生育期に円滑に作業を進められます。",
  },
];

const troubles = [
  {
    h: "一度に短く刈り込んで茶色くなった",
    b: "葉を一気に短くすると、光合成を行う面積が急に減り、芝は体力を失います。伸びすぎてしまった場合は、数回に分けて徐々に目標の高さに近づけてください。刈る高さを変えるのは、芝が元気な時期に限ります。",
  },
  {
    h: "水やりをしているのに元気がない",
    b: "横浜市のマニュアルは、水やりを「1回にたっぷり、回数は少なく」を基本としています。芝の下の土を手で握り、固まれば水やりは不要、崩れるようなら水を与える目安です。土が常に濡れている状態も芝を傷めるため、与えすぎも避けます。土が踏み固められている場合は、水そのものが浸透していない可能性もあります。",
  },
  {
    h: "特定の場所のみ薄くなる",
    b: "人がよく通る場所、日当たりが不足している場所、水が溜まる場所のいずれかであることが多くあります。原因が踏圧であればエアレーション、日照であれば植栽や構造物の見直し、水はけであれば地面の造成そのものの問題になります。同じ手入れを続けても改善しません。",
  },
  {
    h: "刈りかすを放置して根元が蒸れた",
    b: "刈った葉をそのまま残すとサッチとして積もり、水と空気の通りを妨げます。少量であれば分解されますが、量が多い場合は集めて取り除きます。",
  },
  {
    h: "雑草が混ざって増えた",
    b: "雑草は芝が薄くなった場所から侵入します。抜くことも必要ですが、根本的には芝の密度を高めるほうが効果的です。雑草そのものへの対処は別のページで解説しています。",
  },
];

const proWork = [
  {
    h: "自分で行いやすい作業",
    items: [
      "芝刈り（手押し式・電動の芝刈り機で対応できる範囲）",
      "刈りかすや落ち葉の片づけ",
      "水やりと、目に付いた雑草の手取り",
      "狭い範囲の目土入れ",
    ],
  },
  {
    h: "業者に任せたほうが早く結果が出る作業",
    items: [
      "広い面積や傾斜地のエアレーション",
      "土そのものが踏み固まっている場合の下地の改善",
      "水が溜まる場所の排水の見直し",
      "傷んだ芝の張り替えと、下地からのやり直し",
    ],
  },
];

const faqs = [
  {
    q: "冬に芝生が茶色くなりました。枯れてしまったのでしょうか。",
    a: "暖地型の芝であれば、寒い時期に地上部が茶色くなるのは休眠によるもので、枯死とは限りません。暖かくなると再び緑の芽が出てきます。心配な場合は、春先に芽が出てくるかどうかで判断してください。芽吹かない範囲がまとまってある場合は、下地や水はけの問題が考えられます。",
  },
  {
    q: "芝刈りはどのくらいの間隔で行えばよいですか。",
    a: "1回に刈る量を草丈の3分の1までにとどめ、伸びすぎる前に刈るのが基本です。横浜市の校庭向けの目安（ティフトン419）は、春が10〜14日に1回以上、梅雨の間が週1回、梅雨明けから9月前半が5日に1回です。ノシバやコウライシバは、これより少ない頻度で足りるといわれています。",
  },
  {
    q: "エアレーションは毎年必要ですか。",
    a: "人がよく歩く庭ほど土は踏み固められるため、定期的に行う意味があります。反対に、ほとんど立ち入らない芝生では頻度を下げても差し支えありません。水が浸透しにくい、特定の場所のみ薄いといった兆候が出ているかどうかが目安となります。",
  },
  {
    q: "芝生を新しく張るところから業者に頼めますか。",
    a: "張る作業自体は個人でも行われていますが、下地づくりや水はけの確保で問題が生じると、後から修正しにくくなります。自分で行う場合の手順は別のページで解説しています。傾斜地や広い面積は、最初から業者に任せたほうが手戻りが少なくなります。",
  },
];

export default function LawnCarePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: TITLE,
        description:
          "芝刈り・目土入れ・エアレーション・サッチングの意味と順序、季節ごとの手入れの流れを整理しています。",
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

      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "芝生の手入れ" }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">庭づくりガイド</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">{H1}</h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={UPDATED_ISO}>最終更新：{UPDATED_LABEL}</time>
          <span className="w-px h-3 bg-border" />
          <span>造園ナビ編集部</span>
        </div>
        <p className="text-[15px] leading-8 text-text-secondary">
          芝生は、張った時点で完成するものではありません。むしろそこから維持のための作業が始まり、毎年繰り返されます。
          とはいえ、作業が際限なくあるわけではなく、芝刈り・目土入れ・エアレーション・サッチングの4つに整理できます。
          この4つが何のための作業で、いつ、どの順序で行うのかが分かると、芝生の手入れは格段に取り組みやすくなります。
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

      <section id="lawn-basics" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          芝生の手入れは4つの作業に分けられます
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          芝生の管理で使われる用語は多いものの、日常的に行う作業は次の4つに集約されます。
          それぞれが別々の目的を持っており、いずれかを省くと別の箇所に不調が生じます。
        </p>
        <div className="space-y-4">
          {fourWorks.map((w, i) => (
            <div key={w.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2 flex items-start gap-2">
                <span className="mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span>{w.h}</span>
              </h3>
              <p className="text-[15px] leading-8 text-text-secondary">{w.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          順序にも意味があります。サッチをかき出してからエアレーションを行い、開いた穴に目土を入れるという流れであれば、それぞれの作業が次の作業の効果を高めます。
        </p>
      </section>

      <section id="lawn-types" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          暖地型と寒地型で手入れの時期が異なります
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          芝生の手入れについて調べていて情報が食い違うと感じた場合は、芝の系統が異なる可能性があります。
          芝は大きく二系統に分かれ、よく育つ季節が正反対であるためです。自宅の庭の芝がどちらかを把握しないまま手順のみをなぞると、時期が大きくずれます。
        </p>
        <div className="space-y-4">
          {grassTypes.map((g) => (
            <div key={g.h} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{g.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{g.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          国土交通省のガイドラインは、必要な日照の目安を、夏芝（暖地型）が春から秋まで1日6〜8時間、冬芝（寒地型）が秋から春まで1日4〜6時間としています。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          本ページの季節ごとの流れは、住宅の庭で多く使用される暖地型を前提に、生育の段階に沿って記述しています。
          寒地型の場合は、よく育つ季節が入れ替わるものとして読み替えてください。
        </p>
      </section>

      <section id="lawn-mowing" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          芝刈りの考え方と高さの決め方
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          芝刈りで重要なのは、日数ではなく「一度にどれだけ葉を減らすか」です。
          葉は光合成を行う器官であるため、大きく減らせばその分体力を失います。伸びすぎてから一気に刈ると茶色くなるのは、このためです。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          国土交通省のガイドラインは、草丈の上から3分の1を刈り、3分の2を残す方法を芝刈りの基本としています。芝が新しい葉を出す成長点は地表の近くにあり、低く刈りすぎると、枯れたり、生長が遅くなったりします。
          たとえば草丈が6cmまで伸びた芝なら、1回で刈るのは2cmまでで、4cmを残します。
        </p>
        <div className="rounded-2xl border border-border bg-surface-alt p-5">
          <p className="text-[15px] leading-8 text-text-secondary">
            高さを変えたい場合は、一度の芝刈りで変えず、数回に分けて近づけます。また、高さを変える作業は、芝が元気に伸びている時期に行ってください。
            弱っている時期の刈り込みは、回復する力を奪います。
          </p>
        </div>
      </section>

      <section id="lawn-freq" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          芝刈りの頻度と高さの目安（季節別）
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          横浜市が校庭・園庭の芝生（ティフトン419）向けに示している目安です。ティフトン419は、伸びるのが速い夏芝（暖地型）です。
        </p>
        <DataTable head={["時期", "芝刈りの間隔", "刈り高"]} rows={freqRows} min={520} />
        <p className="text-[15px] leading-8 text-text-secondary mt-5 mb-5">
          ノシバやコウライシバは、横浜市の資料で、ティフトン419より芝刈りや肥料の頻度が少ないといわれる一方、傷んだときの回復力は劣るとされています。
          都市再生機構の団地の芝生広場では、野芝・高麗芝を標準とし、4月中旬から11月下旬にかけて年3〜5回、高さ3〜5cmに刈っています。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          年間の回数は、どこまで整えるかで変わります。国土交通省のガイドラインは、まちなかの芝生を3つの水準に分けています。
        </p>
        <DataTable head={["管理の水準", "芝刈り（年）", "肥料（年）", "維持費の目安（1㎡）"]} rows={levelRows} min={640} />
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          広場の管理を想定した目安で、家庭の庭を業者に頼む料金とは異なります。業者の料金は
          <Link href="/guide/lawn-mowing-cost/" className="text-primary underline underline-offset-2 mx-1">
            芝刈りを業者に頼む料金
          </Link>
          で整理しています。
        </p>
      </section>

      <section id="lawn-season" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          季節ごとの手入れの流れ
        </h2>
        <ol className="space-y-4">
          {seasonFlow.map((s, i) => (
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
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          庭木の年間の作業は
          <Link href="/service/maintenance/" className="text-primary underline underline-offset-2 mx-1">
            庭木の年間メンテナンスカレンダー
          </Link>
          にまとめています。芝生と庭木では適期が一致しないため、別々に計画するほうが混乱しません。
        </p>
      </section>

      <section id="lawn-trouble" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          よくある失敗とその原因
        </h2>
        <div className="space-y-4">
          {troubles.map((t) => (
            <div key={t.h} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">{t.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{t.b}</p>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          雑草への対処は
          <Link href="/guide/weed-control/" className="text-primary underline underline-offset-2 mx-1">
            庭の雑草対策
          </Link>
          で解説しています。
        </p>
      </section>

      <section id="lawn-pro" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          自分で行う範囲と、業者に任せたほうがよい範囲
        </h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">
          芝生の手入れは、日常の作業と、下地に手を加える作業とで性質が異なります。
          前者は継続することに意味があり、後者は一度適切に行うと効果が長く続きます。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {proWork.map((p) => (
            <div key={p.h} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-3">{p.h}</h3>
              <ul className="space-y-2">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-[15px] leading-7 text-text-secondary">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          横浜市のマニュアルは、穴を開ける、切れ込みを入れる、砂をまく（目土）といった作業を「更新作業」と呼び、梅雨入りまでに行うとしています。
          芝にとって一時的に大きな負担になるため、校庭では専門家の指導で計画し、専用の機械を使える管理業者に頼む扱いです。
        </p>
        <p className="text-[15px] leading-8 text-text-secondary mt-5">
          芝を新しく張る手順や道具は
          <Link href="/cost/diy/" className="text-primary underline underline-offset-2 mx-1">
            DIY庭づくりガイド
          </Link>
          で解説しています。張る前の下地づくりは、その後の手入れのしやすさを左右します。
        </p>
      </section>

      <section id="lawn-faq" className="scroll-mt-20 mb-12">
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

      <section id="lawn-sources" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          本ページで参照した資料
        </h2>
        <SourceList sources={sources} checked={UPDATED_LABEL} subject="芝刈りの頻度と高さ、肥料、水やり、日照、更新作業の目安" />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">
          関連ページ
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { href: "/guide/weed-control/", label: "庭の雑草対策の選び方" },
            { href: "/service/maintenance/", label: "庭木の年間メンテナンスカレンダー" },
            { href: "/cost/diy/", label: "DIY庭づくりガイド" },
            { href: "/plant/low-maintenance/", label: "手入れが容易な庭木のおすすめ" },
            { href: "/guide/sodding-cost/", label: "芝張りの費用" },
            { href: "/guide/lawn-mowing-cost/", label: "芝刈りを業者に頼む料金" },
            { href: "/guide/artificial-turf-cost/", label: "人工芝の施工を業者に頼む費用" },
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
          下地からの修正が必要と考えられる場合は、一度業者に確認してもらうと原因が明確になります。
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
