import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, articleJsonLd, Cards, Cta, DataTable, FaqList, GuideHeader, L, P, Related, Section, SourceList, Toc,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/zouen-kouji-gyou/";
const UPDATED_LABEL = "2026年12月14日";
const UPDATED_ISO = "2026-12-14";
const TITLE = "造園工事業とは｜建設業許可の29業種での位置づけと工事の例示、許可が必要になる金額";
const DESC =
  "造園工事業は、建設業法の29業種の一つで、整地・樹木の植栽・景石のすえ付けなどで庭園・公園・緑地をつくり、屋上などを緑化する工事を請け負う業種です。工事の例示、許可が必要になる500万円の基準、一般・特定の違い、許可業者数（令和8年3月末 24,070業者）を国土交通省の資料（2026年12月14日確認）で整理します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "造園工事業の内容・例示と、建設業許可が必要になる基準を国土交通省の資料をもとに整理しています。",
  },
};

const toc = [
  { id: "zk-what", label: "造園工事業とは" },
  { id: "zk-example", label: "造園工事に含まれる工事の例示" },
  { id: "zk-permit", label: "建設業許可が必要になる基準" },
  { id: "zk-count", label: "造園工事業の許可業者数" },
  { id: "zk-ask", label: "庭の工事を頼むときの確認点" },
  { id: "zk-faq", label: "よくある質問" },
  { id: "zk-sources", label: "本ページで参照した資料" },
];

const whatItems: Item[] = [
  {
    h: "建設業法の29業種の一つです",
    b: "国土交通省によると、建設工事は土木一式工事と建築一式工事の2つの一式工事と、27の専門工事の計29の種類に分かれ、建設業の許可はこの種類ごとに受けます。造園工事業は専門工事の一つです。",
  },
  {
    h: "庭園・公園・緑地をつくり、緑化する工事です",
    b: "国土交通省の告示では、造園工事を「整地、樹木の植栽、景石のすえ付け等により庭園、公園、緑地等の苑地を築造し、道路、建築物の屋上等を緑化し、又は植生を復元する工事」と定めています。",
  },
  {
    h: "指定建設業7業種の一つです",
    b: "国土交通省の「許可の要件」では、造園工事業を含む7業種を指定建設業としています。指定建設業で特定建設業の許可を受ける場合、営業所に置く技術者は、指導監督的な実務経験だけでは要件を満たせません。",
  },
];

const exampleRows = [
  ["植栽工事", "植生を復元する建設工事が含まれる"],
  ["地被工事", "例示に名称のみ記載（区分の考え方の説明なし）"],
  ["景石工事", "例示に名称のみ記載（区分の考え方の説明なし）"],
  ["地ごしらえ工事", "例示に名称のみ記載（区分の考え方の説明なし）"],
  ["公園設備工事", "花壇、噴水その他の修景施設、休憩所その他の休養施設、遊戯施設、便益施設等の建設工事"],
  ["広場工事・園路工事", "広場工事は修景広場、芝生広場、運動広場その他の広場を築造する工事、園路工事は公園内の遊歩道、緑道等を建設する工事"],
  ["水景工事", "例示に名称のみ記載（区分の考え方の説明なし）"],
  ["屋上等緑化工事", "建築物の屋上、壁面等を緑化する建設工事"],
  ["緑地育成工事", "樹木、芝生、草花等の植物を育成する建設工事で、土壌改良や支柱の設置等を伴って行う工事"],
];

const permitRows = [
  ["許可が必要か", "建築一式工事以外は、工事1件の請負代金が500万円（税込）以上なら許可が必要。500万円未満の「軽微な建設工事」のみなら許可は必須ではない"],
  ["大臣許可・知事許可", "2つ以上の都道府県に営業所を置く場合は国土交通大臣、1つの都道府県のみなら都道府県知事。施工できる区域に制限はない"],
  ["一般建設業・特定建設業", "元請として請け負った1件の工事で、5,000万円以上の下請契約を結ぶ場合は特定建設業（令和7年2月1日から4,500万円→5,000万円）。それ以外は一般建設業"],
  ["許可の有効期間", "5年間。有効期間が満了する30日前までに更新の申請が必要"],
  ["営業所に置く技術者", "営業所ごとに、資格または経験を持つ営業所技術者等を専任で置く。一般建設業では、指定学科を修めたうえでの実務経験、10年以上の実務経験、国家資格者などが該当"],
];

const countRows = [
  ["平成12年3月末", "35,033業者"],
  ["令和7年3月末", "24,396業者"],
  ["令和8年3月末", "24,070業者（前年同月比 ▲326業者・▲1.3％）"],
];

const askItems: Item[] = [
  {
    h: "工事の金額が500万円以上になるかを確認します",
    b: "庭の新設やリフォームで、1件の請負代金が500万円（税込）以上になる場合は、請け負う業者に建設業の許可が必要です。見積もりの段階で、許可の業種に造園工事業が含まれているかと、許可番号を確認します。",
  },
  {
    h: "工事の中心が庭か、舗装・構造物かを分けて伝えます",
    b: "国土交通省の区分の考え方では、人工芝張付け工事のうち、地盤面をコンクリート等で舗装した上にはり付けるものは舗装工事に当たるとされています。植栽中心か、舗装やフェンスなどの構造物中心かで、該当する業種が変わることがあります。",
  },
  {
    h: "毎年の剪定や草刈りは許可の対象かを分けて考えます",
    b: "許可の基準は、工事の完成を請け負う建設工事の金額で判断します。少額の手入れを頼む場合は、許可の有無よりも、作業の技能を示す資格や、作業範囲・処分費の扱いを確認するほうが比べやすくなります。",
  },
];

const faqs: Faq[] = [
  {
    q: "造園工事業の許可がない業者に、庭の工事を頼んでもよいですか。",
    a: "国土交通省によると、建築一式工事以外で、工事1件の請負代金が500万円（税込）未満の「軽微な建設工事」のみを請け負う場合は、必ずしも建設業の許可を受けなくてもよいとされています。500万円以上の工事は、許可を受けた業者に頼む必要があります。",
  },
  {
    q: "造園工事業の許可を受けるには、どの資格者が必要ですか。",
    a: "営業所ごとに、資格または経験を持つ営業所技術者等を専任で置く必要があります。一般建設業では、指定学科を修めたうえでの実務経験、10年以上の実務経験、国家資格者などが該当します。国家資格の例には、造園施工管理技士があります。",
  },
  {
    q: "人工芝を張る工事は、造園工事になりますか。",
    a: "国土交通省の区分の考え方では、人工芝張付け工事のうち、地盤面をコンクリート等で舗装した上にはり付けるものは舗装工事に当たるとされています。造園工事の例示には、地被工事が含まれています。",
  },
  {
    q: "造園工事業の許可業者は、どのくらいありますか。",
    a: "国土交通省の建設業許可業者数調査では、造園工事業の許可業者は令和8年3月末で24,070業者でした。前年同月から326業者（1.3％）減り、平成12年3月末の35,033業者からは31.3％減っています。",
  },
];

const sources: Source[] = [
  {
    org: "国土交通省",
    title: "業種区分、建設工事の内容、例示、区分の考え方（H29.11.10改正）（PDF）",
    url: "https://www.mlit.go.jp/common/001209751.pdf",
  },
  {
    org: "国土交通省",
    title: "建設業の許可とは",
    url: "https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html",
  },
  {
    org: "国土交通省",
    title: "許可の要件",
    url: "https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000082.html",
  },
  {
    org: "国土交通省",
    title: "建設業許可業者数調査の結果について（令和8年3月末現在）（PDF）",
    url: "https://www.mlit.go.jp/report/press/content/002000769.pdf",
  },
];

export default function ZouenKoujiGyouPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "造園工事業とは" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        造園工事業とは、建設業法で定める29の建設工事の種類の一つで、整地、樹木の植栽、景石のすえ付けなどにより庭園・公園・緑地をつくり、道路や建築物の屋上などを緑化する工事を請け負う業種です。
        工事1件の請負代金が500万円（税込）以上の造園工事を請け負うには、造園工事業の建設業許可が必要です。
        国土交通省の調査では、造園工事業の許可業者は令和8年3月末で24,070業者でした。
        本ページでは、工事の例示、許可の基準、許可業者数、庭の工事を頼むときの確認点を整理します。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="zk-what" title="造園工事業とは">
        <Cards items={whatItems} />
      </Section>

      <Section id="zk-example" title="造園工事に含まれる工事の例示">
        <P>
          国土交通省の建設業許可事務ガイドラインは、造園工事の例示として次の工事を挙げています。説明欄には、ガイドラインの区分の考え方に書かれている内容を転記しています。
        </P>
        <DataTable head={["工事の例示", "内容"]} rows={exampleRows} min={520} />
        <After>
          庭木の植え付けは
          <L href="/guide/tree-planting/">庭木を新しく植える</L>
          、芝を張る費用は
          <L href="/guide/sodding-cost/">芝張りの費用</L>
          で解説しています。
        </After>
      </Section>

      <Section id="zk-permit" title="建設業許可が必要になる基準">
        <DataTable head={["項目", "国土交通省の説明"]} rows={permitRows} min={560} />
        <After>
          特定建設業かどうかは、元請として結ぶ下請契約の金額で決まります。発注者から直接請け負う金額そのものには、一般・特定のどちらにも上限はありません。
        </After>
      </Section>

      <Section id="zk-count" title="造園工事業の許可業者数">
        <DataTable head={["時点", "造園工事業の許可業者数"]} rows={countRows} min={420} />
        <After>
          国土交通省「建設業許可業者数調査の結果について（令和8年3月末現在）」の業種別許可業者数の推移をもとに整理しました。令和8年3月末に前年同月より業者数が減った6業種のうち、造園工事業の減少数は建築工事業・土木工事業に次いで3番目でした。
        </After>
      </Section>

      <Section id="zk-ask" title="庭の工事を頼むときの確認点">
        <Cards items={askItems} alt />
        <After>
          工事を管理する技術者の資格は
          <L href="/guide/zouen-sekou-kanri/">造園施工管理技士とは</L>
          、作業の技能を示す資格は
          <L href="/guide/zouen-ginoushi/">造園技能士とは</L>
          で解説しています。
        </After>
      </Section>

      <Section id="zk-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="zk-sources" title="本ページで参照した資料">
        <SourceList sources={sources} checked={UPDATED_LABEL} />
      </Section>

      <Related
        links={[
          { href: "/guide/zouen-sekou-kanri/", label: "造園施工管理技士とは" },
          { href: "/guide/zouen-ginoushi/", label: "造園技能士とは" },
          { href: "/guide/artificial-turf-cost/", label: "人工芝の施工を業者に頼む費用" },
          { href: "/service/garden-design/", label: "庭のデザインを依頼するには" },
          { href: "/cost/price/", label: "造園・庭の手入れの費用" },
        ]}
      />

      <Cta
        text="規模の大きい庭の工事では、造園工事業の許可の有無と許可番号を確認したうえで、複数の業者から見積もりを取ることをおすすめします。"
        updatedLabel={UPDATED_LABEL}
      />
    </article>
  );
}
