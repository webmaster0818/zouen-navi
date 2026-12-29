import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, Bullets, Cards, Cta, DataTable, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Steps, Toc, articleJsonLd,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/winter-care/";
const UPDATED_LABEL = "2026年12月29日";
const PREV_CHECKED = "2026年11月19日";
const UPDATED_ISO = "2026-12-29";
const TITLE = "冬の庭木の寒さ対策｜霜・寒風・乾燥への備えと、冬の間に行う手入れ";
const DESC =
  "冬に庭木が傷む原因は、寒さそのものだけでなく、霜による根の浮き上がり、冷たい風による乾燥、雪の重みなど複数あります。寒さに弱い木の見分け方、冬の前に済ませておく備え、冬の間の水やりと点検、冬に行う手入れと避けるべき作業を整理します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "冬の庭木の寒さ対策として、冬の前の備え、冬の間の水やりと点検、冬に行う手入れを整理しています。",
  },
};

const toc = [
  { id: "wc-cause", label: "冬に庭木が傷む原因は寒さだけではありません" },
  { id: "wc-frost", label: "霜と氷の季節はいつまでか（7都市の平年値）" },
  { id: "wc-weak", label: "冬の備えが必要な木" },
  { id: "wc-before", label: "冬の前に済ませておく備え" },
  { id: "wc-during", label: "冬の間の水やりと点検" },
  { id: "wc-work", label: "冬に行う手入れと、避けるべき作業" },
  { id: "wc-trees", label: "木の種類別・冬の手入れ（梅・サザンカ・ツバキ）" },
  { id: "wc-spring", label: "冬が明けてから確認すること" },
  { id: "wc-faq", label: "よくある質問" },
  { id: "wc-sources", label: "本ページで参照した公的機関・団体の資料" },
];

const causeItems: Item[] = [
  {
    h: "霜と、土の凍結",
    b: "寒い夜に土の中の水分が凍ると、土が持ち上がり、植えたばかりの木や浅く根を張った木の根が浮き上がることがあります。昼に解けて夜に凍ることを繰り返すと、根と土の間に隙間ができ、根が乾きやすくなります。",
  },
  {
    h: "冷たく乾いた風",
    b: "冬に葉を付けている常緑樹は、冬の間も葉から水分が失われます。土が冷えて根が水を吸いにくい時期に、冷たく乾いた風が当たり続けると、葉が水分不足になり、茶色く変色することがあります。",
  },
  {
    h: "雪の重み",
    b: "雪が枝に積もると、枝が重みで曲がり、折れたり裂けたりすることがあります。湿った重い雪ほど、枝にかかる負荷が大きくなります。",
  },
  {
    h: "冬の乾燥",
    b: "冬は雨が少ない地域があり、土の乾燥が見過ごされやすくなります。特に、軒下など雨が当たりにくい場所の木や、鉢植えは、冬でも水切れを起こすことがあります。",
  },
];

const frostRows: string[][] = [
  ["仙台", "11月14日", "4月7日", "11月23日", "4月3日"],
  ["東京", "12月23日", "2月14日", "12月24日", "3月5日"],
  ["金沢", "12月4日", "3月28日（参考値）", "12月13日", "3月21日（参考値）"],
  ["名古屋", "11月30日", "3月21日", "12月6日", "3月23日"],
  ["大阪", "12月10日", "3月18日", "12月17日", "3月9日"],
  ["広島", "12月19日", "3月8日", "12月16日", "3月9日"],
  ["福岡", "12月13日", "3月12日", "12月17日", "2月27日"],
];

const treeRows: string[][] = [
  ["梅", "11〜1月に冬の剪定。形を大きく直す強い剪定は1〜2月の極寒期", "枝の骨格を作る剪定は、葉が落ちている時期に行う"],
  ["サザンカ", "花が終わったらすぐに剪定する", "寒風が当たる場所の木は冬囲いで守る"],
  ["ツバキ", "春の花が終わるまで剪定を待つ", "ユキツバキは冬の乾いた寒風に弱い"],
];

const weakItems: Item[] = [
  {
    h: "植えてから日が浅い木",
    b: "根が十分に張っていない木は、霜で根が浮き上がりやすく、水も吸いにくい状態です。植えた年の冬は、特に注意が必要です。",
  },
  {
    h: "暖かい地域が原産の樹種",
    b: "寒さに弱い樹種は、地域によっては冬の備えが必要になります。購入した際のラベルや販売店の説明で、寒さへの強さを確認しておきます。",
  },
  {
    h: "鉢植えの木",
    b: "鉢植えは、地面に植えた木に比べて、根が外気の影響を受けやすくなります。寒さの厳しい時期は、鉢を建物の近くや風の当たらない場所に移します。",
  },
  {
    h: "風が当たり続ける場所の常緑樹",
    b: "建物の角や、開けた場所に植えた常緑樹は、冬の風で葉が傷みやすくなります。毎年同じ方向の葉が茶色くなる場合は、風の影響が考えられます。",
  },
];

const beforeItems: Item[] = [
  {
    h: "根元を覆って、土の凍結と乾燥を和らげます",
    b: "根元の土を、わらや落ち葉、バークチップなどで覆うと、土の温度の変化と乾燥が和らぎます。覆うものが幹に直接触れ続けると湿気がこもるため、幹のまわりは少し空けます。",
  },
  {
    h: "寒さに弱い木は、覆いで風と霜を防ぎます",
    b: "寒さに弱い木や、植えたばかりの木は、寒冷紗や不織布などで覆い、冷たい風と霜を防ぐ方法があります。ビニールで密閉すると、日中に中の温度が上がりすぎることがあるため、通気を確保します。",
  },
  {
    h: "雪の多い地域では、枝を支える備えをします",
    b: "雪の重みで枝が折れやすい木は、枝を縄で束ねたり、支柱を立てて枝を吊ったりして、雪の重みを分散させます。雪国の庭で見られる雪吊りや雪囲いは、この考え方にもとづくものです。作業には木の形に合わせた技術が必要なため、業者に依頼することが一般的です。",
  },
  {
    h: "支柱と結束を点検します",
    b: "雪や風で支柱が倒れると、木も一緒に倒れます。支柱の根元が腐っていないか、結束が緩んでいないか、幹に食い込んでいないかを、冬の前に確認します。",
  },
  {
    h: "落ち葉を片づけ、排水口を確認します",
    b: "落ち葉が排水口や雨水ますに詰まった状態で冬を迎えると、雪解けの水が流れにくくなります。冬の前に落ち葉を片づけておくと、春の作業も楽になります。",
  },
];

const duringChecks: string[] = [
  "雨や雪の少ない時期が続いた場合は、土の乾き具合を確認します。乾いている場合は、気温が上がる日中に水を与えます。夕方に与えると、夜の間に土の中で凍ることがあります。",
  "霜で根元の土が持ち上がっていないかを確認します。植えたばかりの木で根が浮き上がっている場合は、土が解けてから軽く押さえて戻します。",
  "雪が積もった後は、枝が大きく曲がっていないかを確認します。手の届く範囲の雪は、枝を揺らさずに払い落とします。高い枝の雪を、脚立に乗って払う作業は避けます。",
  "覆いをかけている木は、強風で覆いが外れていないか、中に湿気がこもっていないかを確認します。",
  "鉢植えは、鉢の中の土の乾き具合を確認し、寒さの厳しい日は建物の近くに移します。",
];

const workItems: Item[] = [
  {
    h: "落葉樹の剪定は、葉を落としている時期に行えるものがあります",
    b: "葉を落とした落葉樹は、枝の形が見えやすく、不要な枝を判断しやすくなります。樹種によっては、休眠している冬の時期が剪定の適期とされます。ただし、寒さの厳しい時期に太い枝を切ると、切り口が傷みやすくなることがあるため、樹種ごとの適期を確認します。",
  },
  {
    h: "寒肥は、樹種と土の状態を見て行います",
    b: "冬の間に、春からの成長に備えて肥料を与えることを寒肥と呼びます。すべての木に必要なわけではなく、土の状態や木の様子によって判断します。肥料の考え方は、庭の土と肥料のページで解説しています。",
  },
  {
    h: "常緑樹の強い剪定は、寒い時期を避けます",
    b: "常緑樹は冬も葉で水分を失うため、寒い時期に大きく剪定すると、傷みやすくなります。形を大きく変える剪定は、寒さが和らいでから行います。",
  },
  {
    h: "凍った土を掘る作業は避けます",
    b: "土が凍っている時期は、植え付けや移植に向きません。根を傷め、植えた後も根が張りにくくなります。植え付けや移植は、土が解けて、樹種ごとの適期になってから行います。",
  },
];

const springItems: Item[] = [
  {
    h: "折れた枝と、裂けた枝",
    b: "雪の重みで折れた枝や、付け根が裂けた枝がないかを確認します。裂けた枝は、そこから腐朽が進むことがあるため、処置の方法を決めます。高い場所の枝は、自分で対処せず業者に相談します。",
  },
  {
    h: "葉の変色",
    b: "常緑樹の葉が茶色く変色している場合は、冬の風や乾燥の影響が考えられます。新しい芽が出てくれば、木が生きている目安になります。芽が出ない場合は、枯れているかどうかを確認します。",
  },
  {
    h: "覆いと結束の取り外し",
    b: "霜が降りなくなったら、覆いや雪囲いを外します。外す時期が遅れると、芽が伸びる妨げになったり、中に湿気がこもったりします。",
  },
];

const faqs: Faq[] = [
  {
    q: "冬でも庭木に水やりは必要ですか。",
    a: "地面に植えて根が十分に張った木は、冬は雨や雪の水分で足りることが多いとされます。ただし、雨の少ない時期が続いた場合や、軒下など雨が当たりにくい場所の木、植えたばかりの木、鉢植えは、冬でも水切れを起こすことがあります。土の乾き具合を確認し、乾いている場合は気温が上がる日中に与えてください。",
  },
  {
    q: "常緑樹の葉が冬に茶色くなりました。枯れたのでしょうか。",
    a: "冬の冷たい風や乾燥の影響で、葉が茶色く変色することがあります。葉が傷んでも、枝や幹が生きていれば、春に新しい芽が出ることがあります。枝の皮を爪で軽く削って、内側が緑色であれば生きている目安になります。枯れているかどうかの確認方法は、別のページで解説しています。",
  },
  {
    q: "雪吊りや雪囲いは自分で行えますか。",
    a: "低い木を縄で軽く束ねる程度であれば、自分で行えることがあります。高い木に支柱を立てて枝を吊る雪吊りは、木の形に合わせた技術と高所の作業が必要なため、業者に依頼することが一般的です。雪の多い地域では依頼が集中する時期があるため、早めに相談してください。",
  },
  {
    q: "冬に剪定してもよい木はありますか。",
    a: "落葉樹の中には、葉を落として休眠している時期が剪定の適期とされるものがあります。一方で、常緑樹の強い剪定や、花芽を付けた木の剪定は、時期を誤ると傷んだり、翌年の花が減ったりします。樹種ごとの適期は、剪定のページと年間メンテナンスカレンダーで解説しています。",
  },
  {
    q: "冬の間に業者に依頼できる作業はありますか。",
    a: "落葉樹の剪定、雪吊りや雪囲い、不要な木の伐採などは、冬の間に依頼できる作業として扱われることがあります。対応する作業と時期は業者によって異なるため、依頼したい作業を伝えて確認してください。",
  },
];

const newSources: Source[] = [
  {
    org: "公益財団法人 新潟県都市緑花センター",
    title: "植物Q&Aシステム（サザンカ）",
    url: "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=268",
  },
  {
    org: "公益財団法人 新潟県都市緑花センター",
    title: "植物Q&Aシステム（ツバキ）",
    url: "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413",
  },
  {
    org: "公益財団法人 新潟県都市緑花センター",
    title: "植物Q&Aシステム（ウメ）",
    url: "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=74",
  },
  {
    org: "気象庁（東京）",
    title: "平年値（霜・雪・結氷の初終日と初冠雪日）",
    url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_season.php?prec_no=44&block_no=47662",
  },
  {
    org: "気象庁（仙台）",
    title: "平年値（霜・雪・結氷の初終日と初冠雪日）",
    url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_season.php?prec_no=34&block_no=47590&year=&month=&day=&view=",
  },
  {
    org: "気象庁（金沢）",
    title: "平年値（霜・雪・結氷の初終日と初冠雪日）",
    url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_season.php?prec_no=56&block_no=47605&year=&month=&day=&view=",
  },
  {
    org: "気象庁（名古屋）",
    title: "平年値（霜・雪・結氷の初終日と初冠雪日）",
    url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_season.php?prec_no=51&block_no=47636&year=&month=&day=&view=",
  },
  {
    org: "気象庁（大阪）",
    title: "平年値（霜・雪・結氷の初終日と初冠雪日）",
    url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_season.php?prec_no=62&block_no=47772&year=&month=&day=&view=",
  },
  {
    org: "気象庁（広島）",
    title: "平年値（霜・雪・結氷の初終日と初冠雪日）",
    url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_season.php?prec_no=67&block_no=47765&year=&month=&day=&view=",
  },
  {
    org: "気象庁（福岡）",
    title: "平年値（霜・雪・結氷の初終日と初冠雪日）",
    url: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_season.php?prec_no=82&block_no=47807&year=&month=&day=&view=",
  },
];

const sources: Source[] = [
  {
    org: "富士市（みどりや花の育て方・2025年5月15日更新のページに掲載）",
    title: "樹木の1年間の管理作業について（PDF）",
    url: "https://www.city.fuji.shizuoka.jp/documents/3997/hngtkl000000nskl.pdf",
  },
];

export default function WinterCarePage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "冬の庭木の寒さ対策" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        <strong>冬の庭木の寒さ対策は、植えて間もない木と、寒風が当たる常緑樹を先に囲うことから始めます。</strong>覆いを外す目安になる霜の終わりは、平年で東京が2月14日、名古屋が3月21日、仙台が4月7日です（気象庁の平年値。2026年12月29日確認）。
        <strong>冬（12月〜2月）は、葉を落とした落葉樹のすかし剪定（枝の間引き）を行う時期です。常緑樹のすかしと切り戻しは3〜4月上旬・6〜7月上旬・9月です</strong>（富士市「樹木の1年間の管理作業について」）。
        同資料は、冬の寒い時期の休眠期にある庭木に施す肥料を寒肥と呼び、年間の作業のうち重要なものとしています（2026年11月19日確認）。
        冬の庭木の傷みは、寒さに弱い樹種だけに起きるものではありません。霜で根が浮き上がる、冷たい風で葉が乾く、雪の重みで枝が折れるなど、原因は複数あります。
        本ページでは、冬の備えが必要な木の見分け方、冬の前に済ませておく備え、冬の間の水やりと点検、冬に行う手入れと避けるべき作業、冬が明けてから確認することを整理します。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="wc-cause" title="冬に庭木が傷む原因は寒さだけではありません">
        <P>
          冬に庭木が傷む原因は、気温の低さそのものよりも、霜、冷たい風、雪、乾燥が組み合わさって生じることが多くあります。
          原因によって必要な備えが異なるため、庭の木がどの影響を受けやすいかを確認しておきます。
        </P>
        <Steps items={causeItems} />
      </Section>

      <Section id="wc-frost" title="霜と氷の季節はいつまでか（7都市の平年値）">
        <P>
          囲いをかける時期と外す時期は、住んでいる地域の霜の期間から考えます。気象庁の平年値（1991〜2020年）では、同じ霜の終わりでも、東京と仙台で50日あまりの差があります。
        </P>
        <DataTable head={["地点", "霜の初日", "霜の終日", "結氷の初日", "結氷の終日"]} rows={frostRows} min={560} />
        <After>
          気象庁「平年値（霜・雪・結氷の初終日と初冠雪日）」を加工して作成しました。平年の日付のため、年によって前後します。金沢の終日は、気象庁が参考値としている値です。観測地点の値のため、同じ市内でも庭の場所によって異なります。
        </After>
      </Section>

      <Section id="wc-weak" title="冬の備えが必要な木">
        <Cards items={weakItems} />
        <div className="mt-6">
        <Note>
          新潟県都市緑花センターには、4月に移植したサザンカが元気をなくしたという相談があり、寒風が当たる場所だったことから、冬の風が原因ではないかとして、冬囲いをすすめています。鉢植えのツバキの小苗を暖房のある室内に入れて枯らした相談では、乾きすぎが原因と思われると回答しています。鉢を屋内に移す場合は、暖房の風と土の乾きに注意します。
        </Note>
        </div>
        <After>
          植えたばかりの木の管理は
          <L href="/guide/tree-planting/">庭木を新しく植える</L>
          で解説しています。
        </After>
      </Section>

      <Section id="wc-before" title="冬の前に済ませておく備え">
        <P>
          冬の備えは、寒さが厳しくなる前に済ませておく作業です。気温が下がってからでは、土が固くなり、作業そのものが難しくなります。
        </P>
        <Steps items={beforeItems} />
        <After>
          積雪の多い地域での年間の計画は
          <L href="/area/sapporo/">札幌の造園・庭の手入れ業者の選び方</L>
          、落ち葉の片づけは
          <L href="/guide/fallen-leaves/">落ち葉が多い庭の手入れ</L>
          で解説しています。
        </After>
      </Section>

      <Section id="wc-during" title="冬の間の水やりと点検">
        <Bullets items={duringChecks} />
        <After>
          脚立を使う作業の危険と、自分で行わない作業の判断基準は
          <L href="/guide/garden-safety/">庭作業の事故を防ぐ</L>
          で解説しています。
        </After>
      </Section>

      <Section id="wc-work" title="冬に行う手入れと、避けるべき作業">
        <Cards items={workItems} />
        <After>
          樹種ごとの剪定の時期は
          <L href="/service/pruning/">庭木の剪定費用と適した時期</L>
          と
          <L href="/service/maintenance/">庭木の年間メンテナンスカレンダー</L>
          、肥料の考え方は
          <L href="/guide/soil-fertilizer/">庭の土と肥料</L>
          で解説しています。
        </After>
      </Section>

      <Section id="wc-trees" title="木の種類別・冬の手入れ（梅・サザンカ・ツバキ）">
        <P>
          冬に切ってよい木と、花が終わるまで待つ木があります。新潟県都市緑花センターの回答をもとに、冬に花が咲く、または花を控える3種類を整理しました。
        </P>
        <DataTable head={["木", "冬の剪定", "注意点"]} rows={treeRows} min={560} />
        <After>
          切る枝の選び方は
          <L href="/guide/ume-pruning/">梅の剪定</L>
          と
          <L href="/guide/camellia-sasanqua/">ツバキ・サザンカの剪定</L>
          で解説しています。
        </After>
      </Section>

      <Section id="wc-spring" title="冬が明けてから確認すること">
        <Cards items={springItems} alt />
        <Note>
          葉が茶色くなっていても、春に芽が出るまでは枯れたと判断できないことがあります。伐採を決める前に、枝の内側の状態を確認します。
        </Note>
        <After>
          枯れているかどうかの確認方法は
          <L href="/guide/dead-tree/">庭木が枯れたかどうかの見分け方</L>
          で解説しています。
        </After>
      </Section>

      <Section id="wc-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="wc-sources" title="本ページで参照した公的機関・団体の資料">
        <SourceList sources={newSources} checked={UPDATED_LABEL} />
        <div className="mt-8">
          <SourceList sources={sources} checked={PREV_CHECKED} />
        </div>
      </Section>

      <Related
        links={[
          { href: "/service/maintenance/", label: "庭木の年間メンテナンスカレンダー" },
          { href: "/area/sapporo/", label: "札幌の業者選び｜積雪を考慮した年間計画" },
          { href: "/guide/storm-care/", label: "台風・強風に備える庭木の点検" },
          { href: "/guide/dead-tree/", label: "庭木が枯れたかどうかの見分け方" },
        ]}
      />

      <Cta
        text="雪吊りや雪囲い、高い木の枝の処置は、冬の前に業者に相談することをおすすめします。依頼が集中する時期があるため、早めの相談が日程の確保につながります。"
        updatedLabel={UPDATED_LABEL}
      />
    </article>
  );
}
