import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, Bullets, Cards, Cta, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Toc, articleJsonLd,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/garden-tree-spraying-cost/";
const UPDATED_LABEL = "2027年1月1日";
const UPDATED_ISO = "2027-01-01";
const CHECKED_LABEL = "2026年12月15日";
const TITLE = "庭木の消毒を業者に頼む費用｜公式料金4社の比較と、本数・大きさ別の総額の目安";
const DESC =
  "庭木の消毒（薬剤散布）を業者に頼む費用を、沼山造園・お庭のこじま・ダスキン・くらしのマーケットの公式の料金表示（2026年12月15日確認）で比べました。散布面積の計算方法、庭の規模別の総額、樹幹注入や年間契約の料金、見積もりで確認する項目もご説明します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "庭木の消毒を業者に頼む費用を、公式の料金表示から庭の規模別の総額に換算して整理しています。",
  },
};

const toc = [
  { id: "ts-price", label: "4社の公式の料金表示" },
  { id: "ts-calc", label: "庭の規模別に計算した総額" },
  { id: "ts-inject", label: "散布できない木は樹幹注入という方法がある" },
  { id: "ts-market", label: "くらしのマーケットの表示料金を集計した結果" },
  { id: "ts-plan", label: "1回だけの依頼と年間契約の違い" },
  { id: "ts-extra", label: "料金が上がる条件" },
  { id: "ts-tell", label: "見積もりで伝えること・確認すること" },
  { id: "ts-cert", label: "業者の資格と、薬剤の混ぜ方の確認" },
  { id: "ts-faq", label: "よくある質問" },
  { id: "ts-sources", label: "本ページで参照した資料" },
];

const priceRows: string[][] = [
  ["沼山造園（害虫の駆除・防除）", "散布面積ごとの定額", "0〜25㎡ 5,500円／25〜50㎡ 7,700円／50〜75㎡ 9,900円（税込）"],
  ["沼山造園（病気の治療・予防）", "散布面積ごとの定額", "1〜40㎡ 5,500円／40〜80㎡ 8,800円／80〜120㎡ 13,200円（税込）"],
  ["お庭のこじま", "1本ごと、または庭全体", "1本（2m程）500円〜／1本（5m以上）800円〜／お庭全体 4,400円〜（税込・税抜の表記なし）"],
  ["ダスキン トータルグリーン（樹木の年間お手入れサービス）", "年7回（寒冷地は6回）の定期契約", "1回 6,600円〜（税込）。施肥と病害虫の防除を含む。剪定は別途見積もり"],
  ["くらしのマーケット（毛虫予防サービス）", "店舗ごとの料金・樹幹注入", "サイトが示す相場は1本あたり 8,000〜15,000円"],
];

const calcRows: string[][] = [
  ["高さ2m・葉幅1.5mの木が3本", "9㎡", "5,500円", "5,500円", "1,500円〜（500円×3本）"],
  ["高さ3m・葉幅2mの木が5本", "30㎡", "7,700円", "5,500円", "4,400円〜（お庭全体の料金）"],
  ["高さ5m・葉幅3mの木が4本", "60㎡", "9,900円", "8,800円", "3,200円〜（800円×4本）"],
];

const marketRows: string[][] = [
  ["5,000円未満", "9件"],
  ["5,000円以上1万円未満", "17件"],
  ["1万円", "21件"],
  ["1万円を超える", "3件"],
];

const planItems: Item[] = [
  {
    h: "発生したときに1回だけ頼む",
    b: "沼山造園の面積ごとの定額や、お庭のこじまの1本ごとの料金が当てはまります。発生している木だけを対象にできるため、木の本数が少ない庭では総額を抑えやすい頼み方です。",
  },
  {
    h: "樹木全体を年間で管理する",
    b: "ダスキンの「樹木の年間お手入れサービス」は年7回（寒冷地は6回）で、1回6,600円〜です。下限の料金で計算すると、年7回で46,200円〜、年6回で39,600円〜になります。契約期間中に新たな害虫が発生した場合は、無料で再作業を行うと案内されています。",
  },
  {
    h: "毛虫と雑草の対策をまとめて頼む",
    b: "同社の「ケムシと雑草おまかせサービス」は年6回で、敷地面積50坪まで1回8,910円〜です。下限の料金で計算すると年53,460円〜になります。6回の内訳は、毛虫の対策が春・夏・冬の3回、雑草の対策が3回です。初回の時期により、定期1回分の料金が追加される場合があります。",
  },
];

const extraItems: string[] = [
  "車などの養生：沼山造園は、避けられない車などに養生が必要な場合、養生代を加算するとしています。",
  "誘導員：同社は、樹木が大きく人通りが多い場所で、散布時に誘導員が必要な場合も費用を加算するとしています。",
  "剪定：同社の事例では、葉を丸めて中に隠れたアブラムシに散布だけでは対処できず、剪定の料金が別にかかっています。",
  "処分費：同社の料金表には「別途ゴミ処分費がかかります」と記載されています。",
  "駐車料金・時間外の作業：ダスキンは、駐車場所がない場合の有料駐車場の料金を依頼者の負担とし、土日・祝日や夜間の作業は追加の費用が発生する場合があるとしています。",
];

const tellItems: string[] = [
  "木の種類・本数・高さ・葉の広がりの幅（高さ×幅が散布面積の目安になります）。",
  "発生している虫や症状の写真。虫の対処か病気の対処かで、料金表が分かれている業者があります。",
  "隣家・道路・通学路との距離と、車・洗濯物・家庭菜園・池の有無。",
  "薬剤代・出張費・処分費が表示の料金に含まれるか。",
  "使用する農薬の名称と、その木に使用できる登録があるか。",
  "近隣への事前の周知を誰が行うか。",
];

const certItems: Item[] = [
  {
    h: "国の通知が例に挙げる資格",
    b: "農林水産省と環境省の通知は、地方公共団体が植栽の防除を委託するときの入札の資格要件の例として、指定の研修の受講や、農薬管理指導士、農薬適正使用アドバイザー、緑の安全管理士、技術士（農業部門・植物保護）等の資格を挙げています。家庭の庭の依頼に求められる条件ではありませんが、業者に農薬の資格や研修の有無を尋ねるときの手がかりになります。",
  },
  {
    h: "複数の薬剤を現地で混ぜて使うか",
    b: "通知は、公園や街路樹などの防除で、発生前の予防のためにいくつかの農薬を混ぜて使う「現地混用」は行わないこととし、有機リン系農薬同士の混用は決して行わないよう求めています。見積もりで、使う薬剤の数と、混ぜて使う場合の理由を確認します。",
  },
  {
    h: "作業の記録の写しを受け取れるか",
    b: "通知は、使用した年月日、場所と対象の植物、農薬の種類または名称、使用量または希釈倍数を記録して一定期間保管し、防除を委託している場合は記録の写しを委託者が保管するよう求めています。次の年に別の業者へ頼むときも、前回使った薬剤を伝えられます。",
  },
];

const faqs: Faq[] = [
  {
    q: "庭木の消毒は1本だけでも頼めますか。",
    a: "お庭のこじまは、2m程の木で1本500円〜、5m以上の木で1本800円〜の料金を掲載しています。沼山造園は面積ごとの定額のため、小さな木1本でも5,500円（税込）です。1本だけの依頼では、出張費や最低料金の有無を先に確認します。",
  },
  {
    q: "お庭110番の消毒の料金はいくらですか。",
    a: "2026年12月15日時点で、お庭110番の料金ページでは消毒・施肥の料金が「別途お見積り」となっています。料金ページに単価の掲載がないため、現地の状況を伝えて見積もりを取ります。",
  },
  {
    q: "毎年決まった時期に消毒を頼む必要はありますか。",
    a: "農林水産省と環境省の通知は、公園や街路樹などの植栽について、病害虫の発生や被害の有無にかかわらず定期的に農薬を散布することをやめ、早期に発見してせん定や捕殺などで対応するよう求めています。家庭の庭でも、発生の状況を業者に見てもらい、散布が必要かを確認してから依頼すると、不要な費用を避けられます。",
  },
  {
    q: "薬剤を使わずに虫を取ってもらうと、費用は安くなりますか。",
    a: "沼山造園の料金表では、虫を物理的に駆除する料金は高さ2mまで16,500円、2〜3mで33,000円、3〜4mで55,000円（いずれも税込・ゴミ処分費は別途）で、薬剤散布より高く設定されています。被害が一部の枝に限られる場合は、剪定で取り除く方法の料金も確認します。",
  },
];

const sources: Source[] = [
  { org: "沼山造園", title: "庭木の害虫駆除・防除（薬剤散布/消毒）", url: "https://numayama-zoen.com/service-contents-of-numayama-zoen/pest-extermination" },
  { org: "沼山造園", title: "植木・庭木の病気治療・予防", url: "https://numayama-zoen.com/service-contents-of-numayama-zoen/pest-control" },
  { org: "お庭のこじま（LINE公式アカウント）", title: "消毒・殺虫", url: "https://page.line.me/182zputw/showcase/1198413620138504/item/1198416593055634" },
  { org: "ダスキン トータルグリーン", title: "樹木の年間お手入れサービス", url: "https://www.duskin.jp/totalgreen/manage/tg000110/" },
  { org: "ダスキン トータルグリーン", title: "ケムシと雑草おまかせサービス", url: "https://www.duskin.jp/totalgreen/gardencare/tg000410/" },
  { org: "ダスキン トータルグリーン", title: "ケムシ予防サービス", url: "https://www.duskin.jp/totalgreen/insect/tg000280/" },
  { org: "ダスキン トータルグリーン", title: "松くい虫予防サービス", url: "https://www.duskin.jp/totalgreen/insect/tg000040/" },
  { org: "くらしのマーケット", title: "毛虫予防サービス", url: "https://curama.jp/caterpillar-prevention/" },
  { org: "お庭110番", title: "料金のご案内", url: "https://www.kusakari-a.com/price/" },
  { org: "農林水産省・環境省", title: "住宅地等における農薬使用について", url: "https://www.maff.go.jp/j/nouyaku/n_tekisei/jutakuti/20130426tuchi.html", checked: "2027年1月1日" },
];

function Table({ head, rows, min }: { head: string[]; rows: string[][]; min: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className={`w-full text-sm ${min}`}>
        <thead>
          <tr className="bg-surface-alt">
            {head.map((h) => (
              <th key={h} className="text-left font-semibold text-text-primary px-4 py-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={r[0]} className={idx % 2 ? "bg-surface-alt" : "bg-surface"}>
              <th scope="row" className="text-left align-top font-semibold text-text-primary px-4 py-3">{r[0]}</th>
              {r.slice(1).map((c, i) => (
                <td key={i} className="px-4 py-3 align-top text-text-secondary leading-7">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GardenTreeSprayingCostPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "庭木の消毒を業者に頼む費用" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        庭木の消毒（薬剤散布）を業者に頼む費用は、公式に料金を掲載している造園業者の表示で、小さな庭なら1回4,400円〜5,500円が下限の目安です。
        沼山造園は散布面積25㎡までの害虫駆除を5,500円（税込）、お庭のこじまは庭全体の消毒を4,400円〜としています（2026年12月15日確認）。
        散布ではなく幹に薬剤を注入する方法は1本ごとの料金で、くらしのマーケットが示す相場は1本8,000〜15,000円、ダスキンは22,000円〜です。
        本ページでは、料金の決め方の違いをそろえて、庭の規模別の総額を計算しています。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="ts-price" title="4社の公式の料金表示">
        <P>庭木の消毒や病害虫の防除の料金を公式ページに掲載している4社の表示を転記しました。</P>
        <Table head={["業者（サービス）", "料金の決め方", "公式ページの表示"]} rows={priceRows} min="min-w-[640px]" />
        <After>
          沼山造園の見積もりの対応エリアは、東京都・神奈川県・埼玉県・北海道・宮城県の一部の市区です。依頼できる地域は業者ごとに異なるため、お住まいの地域が対象かを先に確認します。ダスキンも、地域により訪問できない場所があると案内しています。
        </After>
      </Section>

      <Section id="ts-calc" title="庭の規模別に計算した総額">
        <P>
          沼山造園の散布面積は「木の高さ×葉幅」で計算します。この方法で3通りの庭の散布面積を求め、2社の料金を当てはめました。
        </P>
        <Table
          head={["庭の条件", "散布面積", "沼山造園（害虫）", "沼山造園（病気）", "お庭のこじま"]}
          rows={calcRows}
          min="min-w-[680px]"
        />
        <After>
          当サイトによる計算です。お庭のこじまの1本ごとの料金は「2m程」と「5m以上」の2区分で、高さ3mの木の料金は掲載されていないため、お庭全体の料金を記載しました。同社の料金はすべて下限の金額です。処分費などの追加の費用は含めていません。
        </After>
        <Note>
          沼山造園の害虫駆除のページは、料金表で5,500円の範囲を「0〜25㎡」とする一方、事例の説明では「1㎡から40㎡まで」としています。25㎡を超える庭では、どちらの区分が適用されるかを見積もりで確認します。
        </Note>
      </Section>

      <Section id="ts-inject" title="散布できない木は樹幹注入という方法がある">
        <P>
          隣家や道路が近く薬剤を散布できない木には、幹に穴をあけて薬剤を注入し、毛虫の発生を予防する方法があります。ダスキンの「ケムシ予防サービス」は、幹の直径10〜15cm未満の木で1本22,000円〜（税込）、予防の期間は約1年です。発生した害虫の駆除ではなく予防のサービスで、樹木の休眠期・開花期や、花・葉・果実を食用とする樹種には施工できません。
        </P>
        <P last>
          松くい虫の予防は別のサービスで、幹の直径15cmまでの松で1本22,000円〜（税込）、施工は冬季のみです。松の手入れ全体は
          <L href="/guide/pine-care/">庭の松の手入れ</L>
          、剪定の料金は
          <L href="/guide/pine-pruning-cost/">松の剪定を業者に頼む費用</L>
          で解説しています。
        </P>
      </Section>

      <Section id="ts-market" title="くらしのマーケットの表示料金を集計した結果">
        <P>
          くらしのマーケットの「毛虫予防サービス」は、薬品の樹幹注入を店舗ごとの料金で予約できるサービスです。2026年12月15日に、一覧の1ページ目に表示された50件の料金を当サイトで集計しました。
        </P>
        <Table head={["表示料金", "件数（50件中）"]} rows={marketRows} min="" />
        <After>
          中央値は9,000円、最も低い料金は1,000円、最も高い料金は34,500円でした。同サイトは、幹の太さによって料金が変わると案内しています。低い料金の店舗では、対象となる幹の太さや本数の条件を予約の前に確認します。
        </After>
      </Section>

      <Section id="ts-plan" title="1回だけの依頼と年間契約の違い">
        <Cards items={planItems} />
      </Section>

      <Section id="ts-extra" title="料金が上がる条件">
        <Bullets items={extraItems} />
      </Section>

      <Section id="ts-tell" title="見積もりで伝えること・確認すること">
        <Bullets items={tellItems} />
        <After>
          農林水産省と環境省の通知は、住宅地等で農薬を散布する際、目的・日時・農薬の種類・連絡先を事前に周辺住民へ周知し、無風または風が弱いときに行うことを求めています。通知の内容と業者への確認事項は
          <L href="/guide/spraying/">住宅地で庭木の消毒を行う・依頼する場合</L>
          、虫や病気の見分け方は
          <L href="/guide/pest-disease/">庭木の害虫と病気の見分け方</L>
          で解説しています。
        </After>
      </Section>

      <Section id="ts-cert" title="業者の資格と、薬剤の混ぜ方の確認">
        <Cards items={certItems} />
      </Section>

      <Section id="ts-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="ts-sources" title="本ページで参照した資料">
        <SourceList sources={sources} checked={CHECKED_LABEL} />
      </Section>

      <Related
        links={[
          { href: "/guide/spraying/", label: "住宅地で庭木の消毒を行う・依頼する場合" },
          { href: "/guide/pest-disease/", label: "庭木の害虫と病気の見分け方" },
          { href: "/guide/camellia-sasanqua/", label: "ツバキ・サザンカの剪定とチャドクガ" },
          { href: "/guide/herbicide-spraying-cost/", label: "除草剤の散布を業者に頼む費用" },
          { href: "/cost/price/", label: "造園・庭の手入れの費用" },
        ]}
      />

      <Cta
        text="庭木の消毒の費用は、散布する面積・木の本数・周囲の環境で変わります。虫や症状の写真と木の大きさを伝えて、複数の業者から見積もりを取ることをおすすめします。"
        updatedLabel={CHECKED_LABEL}
      />
    </article>
  );
}
