import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, Bullets, Cards, Cta, DataTable, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Toc, articleJsonLd,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/sodding-cost/";
const UPDATED_LABEL = "2027年1月1日";
const MLIT_CHECKED = "2026年12月29日";
const PREV_CHECKED = "2026年11月21日";
const UPDATED_ISO = "2027-01-01";
const H1 = "芝張りの費用｜2社の公式表示で比べた10㎡あたりの目安と、料金に含まれる作業の確認点";
const TITLE = "芝張りの単価と費用｜1㎡・10㎡あたりの公式料金と、国の積算基準でみた人件費";
const DESC =
  "業者に芝張りを依頼する場合の費用を、くらしのマーケット（芝張りの相場 10平米 ¥10,000〜¥28,000・2026年11月21日確認）とお庭110番（芝張り施工 780円〜/㎡・税込・2027年1月1日確認）の公式表示で比べました。国土交通省の積算基準と労務単価から計算した、1㎡あたりの人件費も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "芝張りの単価と費用を2社の公式表示と国の積算基準で比べ、料金に含まれる作業と見積もりの確認点を整理しています。",
  },
};

const toc = [
  { id: "sd-price", label: "2社の公式表示で比べた芝張りの費用" },
  { id: "sd-public", label: "公共工事の積算基準でみた芝張りの単価（1㎡あたりの人件費）" },
  { id: "sd-included", label: "料金に含まれる作業と、別になりやすい作業" },
  { id: "sd-estimate", label: "見積もりを依頼する前に伝えること" },
  { id: "sd-replace", label: "張り替えの場合の注意点" },
  { id: "sd-faq", label: "よくある質問" },
  { id: "sd-sources", label: "本ページで参照した資料" },
];

type PriceRow = { company: string; shown: string; per10: string; note: string };

const priceRows: PriceRow[] = [
  {
    company: "くらしのマーケット（芝張り）",
    shown: "芝張りの相場　10平米　¥10,000〜¥28,000",
    per10: "10,000〜28,000円（ページの表示どおり）",
    note: "税込・税抜の表記はページ上になし。出店者ごとに料金が異なり、カテゴリの掲載は384件（2026年11月21日表示）",
  },
  {
    company: "お庭110番（芝張り施工）",
    shown: "780円〜/㎡（税込）",
    per10: "7,800円〜（当サイトで 780円×10㎡ を計算した下限）",
    note: "平らな土地で小石などの不純物がない場合の最低料金。土を平らにする作業や、今ある芝生をはがす作業は別途料金。「対応エリア・加盟店により記載価格や条件では対応できない場合がございます」と注記。現地調査の後に見積もり",
  },
];

const laborRows: string[][] = [
  ["北海道", "24,400円", "21,500円", "約763円", "約1,083〜1,160円"],
  ["宮城県", "26,600円", "23,600円", "約835円", "約1,186〜1,270円"],
  ["東京都", "27,700円", "27,000円", "約926円", "約1,314〜1,407円"],
  ["愛知県", "25,900円", "25,200円", "約865円", "約1,228〜1,314円"],
  ["大阪府", "28,100円", "23,800円", "約857円", "約1,216〜1,302円"],
  ["福岡県", "25,400円", "24,100円", "約834円", "約1,184〜1,267円"],
];

const publicFacts: string[] = [
  "人の手間（1㎡あたり）は、世話役0.002人、造園工0.011人、普通作業員0.023人です。10㎡なら、造園工0.11人と普通作業員0.23人になります。",
  "使う芝の量は、すき間なく張る「べた張り」が1㎡あたり1.0㎡、間を空けて張る「目地張り」が0.7㎡です。目地張りは芝の量が3割少なくなります。",
  "目土（芝の上にかける土）は、どちらの張り方も1㎡あたり0.027㎥です。10㎡なら0.27㎥になります。",
  "対象の芝は、こうらい芝と野芝です。",
];

const includedItems: Item[] = [
  {
    h: "くらしのマーケットの共通の作業内容",
    b: "くらしのマーケットの芝張りのカテゴリでは、すべてのサービスに共通の作業内容として「芝・目土は出店者が用意 / 床土の整地 / 芝張り / 目土 / 散水」を定め、表示されている料金はこの作業内容を含むと記載しています。",
  },
  {
    h: "既存の芝や雑草の撤去、残土の処分",
    b: "くらしのマーケットの共通の作業内容に、既存の芝をはがす作業や、雑草・石の撤去、出た土の処分は書かれていません。お庭110番は、土を平らにする場合や、今ある芝生をはがす場合は別途料金としています。張る場所に芝や雑草が残っている場合は、撤去と処分を料金に含めるかを見積もりの段階で確認します。",
  },
  {
    h: "土の入れ替え・土壌改良",
    b: "お庭110番は、芝張り施工とは別に、草刈り・除草のサービスの一つとして「土壌改良すきこみ」を挙げています（単価の表示はありません）。土の状態によって土壌改良を加えるかどうかで、総額が変わります。",
  },
];

const tellItems: string[] = [
  "張る面積（㎡）。面積が分からない場合は、縦と横の長さを測って伝えます。",
  "新しく芝を張るのか、枯れた芝を張り直すのか。くらしのマーケットは、張りなおしか新しく張るのかで施工内容が異なるため、事前に状況を伝えるよう案内しています。",
  "張る場所の状態（小石の有無、日当たり、水はけ）。くらしのマーケットは、小石などの不純物があるとすぐに枯れてしまうこと、平らで日当たりと水はけがよい場所のほうが育ちがよいことを挙げています。",
  "芝の種類の希望。希望がない場合は、日当たりや用途を伝えて業者に相談します。",
  "既存の芝・雑草・石の撤去と処分、土の入れ替えが必要かどうか。",
];

const replaceItems: Item[] = [
  {
    h: "枯れた原因を先に確かめます",
    b: "日当たり、水はけ、踏まれ方などが原因で枯れた場合は、同じ条件のまま張り替えても同じことが起きることがあります。張り替えの見積もりと合わせて、原因の見立てを業者に聞きます。",
  },
  {
    h: "はがした芝の処分を確認します",
    b: "張り替えでは、古い芝と根についた土が出ます。たとえば千葉市は、芝生の根は土が多くついているため木の枝・刈り草・葉の資源収集には出せず、可燃ごみとして出すよう案内しています。出し方は自治体ごとに異なります。処分を業者に任せるかどうかを確認します。",
  },
  {
    h: "張った後の水やりと養生の期間を聞きます",
    b: "張った直後は根が付くまで水やりが必要です。根付くまで芝の上を歩かない期間や、最初の芝刈りの時期を、作業の際に確認します。",
  },
];

const faqs: Faq[] = [
  {
    q: "芝張りの1㎡あたりの単価はいくらですか。",
    a: "お庭110番の公式の表示は、芝張り施工780円〜/㎡（税込・2027年1月1日確認）です。平らな土地で小石などの不純物がない場合の最低料金で、土を平らにする作業や今ある芝生をはがす作業は別途料金です。国土交通省の積算基準と令和8年3月からの労務単価で計算した造園工と普通作業員の人件費は、東京都で1㎡あたり約926円、専門工事業者の諸経費を加えて約1,314〜1,407円です。この計算に芝の代金や整地の費用は含みません。",
  },
  {
    q: "芝張りを業者に頼むと、10㎡でいくらかかりますか。",
    a: "公式の表示では、くらしのマーケットの芝張りの相場が10平米で¥10,000〜¥28,000（2026年11月21日確認）、お庭110番の芝張り施工が780円〜/㎡（税込・2027年1月1日確認）です。お庭110番の単価で10㎡を計算すると7,800円からになりますが、平らで小石などがない土地の最低料金です。既存の芝の撤去、土壌改良、処分を加えると総額は変わるため、見積もりで確認してください。",
  },
  {
    q: "表示されている料金には、芝の代金も含まれますか。",
    a: "くらしのマーケットの芝張りのカテゴリは、共通の作業内容として「芝・目土は出店者が用意」と記載し、表示されている料金はこの作業内容を含むとしています。お庭110番の料金ページと芝刈りのサービスページには芝の代金の扱いの記載がないため、見積もりの際に確認してください。",
  },
  {
    q: "芝張りの費用が高くなるのは、どのような場合ですか。",
    a: "多くの場合、面積が広い場合、既存の芝や雑草・石を撤去する場合、土の入れ替えや土壌改良を行う場合、出た土や芝の処分を依頼する場合に総額が上がります。お庭110番は、土を平らにする場合や、今ある芝生をはがす場合は別途料金が発生するとしています。",
  },
  {
    q: "自分で芝を張る場合と、業者に頼む場合の違いは何ですか。",
    a: "業者に依頼すると、床土の整地から芝張り、目土、散水までをまとめて任せられます（くらしのマーケットの共通の作業内容）。自分で張る場合は、芝と目土の購入、整地、張った後の管理を自分で行います。芝を張った後の手入れは、芝生の手入れガイドで解説しています。",
  },
];

const newSources: Source[] = [
  {
    org: "国土交通省 大臣官房官庁営繕部",
    title: "公共建築工事標準単価積算基準（令和8年改定）（PDF）",
    url: "https://www.mlit.go.jp/gobuild/content/001733127.pdf",
  },
  {
    org: "国土交通省 不動産・建設経済局",
    title: "令和8年3月から適用する公共工事設計労務単価について（PDF）",
    url: "https://www.mlit.go.jp/report/press/content/001981942.pdf",
  },
];

const sources: Source[] = [
  { org: "くらしのマーケット", title: "芝張りを料金と口コミで比較！おすすめ事業者ランキング", url: "https://curama.jp/sodding/" },
  { org: "千葉市", title: "剪定枝等（木の枝・刈り草・葉）の再資源化事業", url: "https://www.city.chiba.jp/kankyo/junkan/shushugyomu/senteieda-recycle.html" },
  { org: "お庭110番（草刈り110番）", title: "草刈り、剪定、伐採、芝刈りなどのお庭のお手入れに関するサービスの料金表", url: "https://www.kusakari-a.com/price/", checked: "2027年1月1日" },
  { org: "お庭110番（草刈り110番）", title: "芝刈り、芝張り、エアレーションなどのサービスに対応", url: "https://www.kusakari-a.com/service-shibakari/", checked: "2027年1月1日" },
  { org: "お庭110番（草刈り110番）", title: "草刈り、草むしり、除草、機械刈り・土壌改良すきこみなどのサービスに対応", url: "https://www.kusakari-a.com/service-kusakari-josou/", checked: "2027年1月1日" },
];

export default function SoddingCostPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "芝張りの費用" }]} />

      <GuideHeader title={H1} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        業者に芝張りを依頼する費用は、公式の表示で、くらしのマーケットが「芝張りの相場　10平米　¥10,000〜¥28,000」（2026年11月21日確認）、お庭110番が「芝張り施工 780円〜/㎡（税込）」（2027年1月1日確認）です。
        お庭110番の単価で10㎡を計算すると7,800円からですが、平らな土地で小石などの不純物がない場合の最低料金で、土を平らにする作業や今ある芝生をはがす作業は別途料金です。
        いずれも目安であり、既存の芝や雑草の撤去、土壌改良、処分を加えると総額は変わります。
        本ページでは、料金に含まれる作業、見積もりの前に伝えること、張り替えの場合の注意点を整理します。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="sd-price" title="2社の公式表示で比べた芝張りの費用">
        <P>
          当サイトで、芝張りを扱う2社の公式ページを開き、表示されている金額を10㎡あたりにそろえました。お庭110番は1㎡あたりの単価のため、10㎡分を計算しています。
        </P>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="bg-surface-alt">
                <th className="text-left font-semibold text-text-primary px-4 py-3 whitespace-nowrap">サービス</th>
                <th className="text-left font-semibold text-text-primary px-4 py-3">公式ページの表示</th>
                <th className="text-left font-semibold text-text-primary px-4 py-3">10㎡あたり</th>
                <th className="text-left font-semibold text-text-primary px-4 py-3">注記</th>
              </tr>
            </thead>
            <tbody>
              {priceRows.map((r, idx) => (
                <tr key={r.company} className={idx % 2 ? "bg-surface-alt" : "bg-surface"}>
                  <th scope="row" className="text-left align-top font-semibold text-text-primary px-4 py-3">
                    {r.company}
                  </th>
                  <td className="px-4 py-3 align-top text-text-secondary leading-7">{r.shown}</td>
                  <td className="px-4 py-3 align-top text-text-secondary leading-7">{r.per10}</td>
                  <td className="px-4 py-3 align-top text-text-secondary leading-7">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <After>
          くらしのマーケットの表示は2026年11月21日、お庭110番の表示は2027年1月1日時点のもので、変更されることがあります。実際の金額は、現地の状態を見たうえでの見積もりで確認してください。
        </After>
        <Note>
          お庭110番の芝張り施工の単価は、芝刈りのサービスページに表示されています。料金ページの一覧では、芝張り施工は芝刈りの項目に含まれ、個別の単価はありません。
        </Note>
      </Section>

      <Section id="sd-public" title="公共工事の積算基準でみた芝張りの単価（1㎡あたりの人件費）">
        <P>
          国土交通省の「公共建築工事標準単価積算基準（令和8年改定）」は、芝張り1㎡あたりに必要な人の手間と材料の量を定めています。
        </P>
        <Bullets items={publicFacts} />
        <div className="mt-6">
        <P>
          この手間に、令和8年3月から適用されている公共工事設計労務単価（8時間あたり）を掛けると、造園工と普通作業員の人件費は次のとおりです。
        </P>
        </div>
        <DataTable
          head={["都道府県", "造園工の単価", "普通作業員の単価", "1㎡あたりの人件費", "専門工事業者の諸経費（42〜52%）を加えた額"]}
          rows={laborRows}
          min={720}
        />
        <After>
          計算式は「造園工の単価×0.011＋普通作業員の単価×0.023」で、当サイトが計算しました。世話役の人件費、芝と目土の代金、既存の芝の撤去や整地、運搬の費用は含みません。
        </After>
        <div className="mt-6">
        <Note>
          公共工事の予定価格を計算するための数字で、個人宅の料金を示すものではありません。見積書を見る際に、1㎡あたりの金額が人件費・芝の代金・整地や処分のどれで構成されているかを確認する手がかりになります。
        </Note>
        </div>
      </Section>

      <Section id="sd-included" title="料金に含まれる作業と、別になりやすい作業">
        <Cards items={includedItems} />
        <After>
          2社を含む造園・庭の手入れの公式料金は
          <L href="/cost/price/">造園・庭の手入れの費用</L>
          でまとめています。
        </After>
      </Section>

      <Section id="sd-estimate" title="見積もりを依頼する前に伝えること">
        <Bullets items={tellItems} />
      </Section>

      <Section id="sd-replace" title="張り替えの場合の注意点">
        <Cards items={replaceItems} alt />
        <After>
          芝を張った後の芝刈り・目土・エアレーションは
          <L href="/guide/lawn-care/">芝生の手入れガイド</L>
          、水はけが悪い場所の改善は
          <L href="/guide/drainage/">庭の水はけが悪いときの原因と対処</L>
          で解説しています。
        </After>
      </Section>

      <Section id="sd-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="sd-sources" title="本ページで参照した資料">
        <SourceList sources={newSources} checked={MLIT_CHECKED} />
        <div className="mt-8">
          <SourceList sources={sources} checked={PREV_CHECKED} />
        </div>
      </Section>

      <Related
        links={[
          { href: "/guide/lawn-care/", label: "芝生の手入れガイド" },
          { href: "/guide/artificial-turf-cost/", label: "人工芝の施工を業者に頼む費用" },
          { href: "/guide/lawn-mowing-cost/", label: "芝刈りを業者に頼む料金" },
          { href: "/cost/price/", label: "造園・庭の手入れの費用" },
          { href: "/guide/weed-control/", label: "庭の雑草対策" },
          { href: "/guide/drainage/", label: "庭の水はけが悪いときの原因と対処" },
        ]}
      />

      <Cta
        text="芝張りの総額は、面積と、既存の芝・雑草の撤去や土壌改良の有無で変わります。張る場所の状態を伝えて、複数の業者から見積もりを取ることをおすすめします。"
        updatedLabel="2026年11月21日（お庭110番の料金は2027年1月1日）"
      />
    </article>
  );
}
