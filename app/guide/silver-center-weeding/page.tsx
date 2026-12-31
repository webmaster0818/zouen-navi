import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, Cards, Cta, DataTable, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Toc, articleJsonLd,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/silver-center-weeding/";
const UPDATED_LABEL = "2026年12月31日";
const UPDATED_ISO = "2026-12-31";
const CHECKED_LABEL = "2026年12月14日";
const TITLE = "シルバー人材センターに草むしり・草刈りを頼む料金｜4センターの公式の時間単価を比較";
const DESC =
  "シルバー人材センターの草むしり（手作業の除草）と草刈り（機械）の料金は、作業員1人の時間・日の単価×人数×作業時間で決まります。千葉市・松戸市・つくば市・金沢市の公式の単価、1人2時間の換算額、草の処分の扱いを2026年12月14日に確認して比べました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "シルバー人材センター4か所の公式の除草・草刈りの単価を比べ、草むしりを頼む場合の料金の考え方を整理しています。",
  },
};

const toc = [
  { id: "sw-table", label: "4センターの草むしり・草刈りの単価" },
  { id: "sw-calc", label: "1人2時間の手作業に換算した額" },
  { id: "sw-dispose", label: "むしった草の処分と、引き受けない作業" },
  { id: "sw-ukeoi", label: "草むしりは「請負」。当日の細かい指示はできない" },
  { id: "sw-check", label: "依頼の前に確認すること" },
  { id: "sw-faq", label: "よくある質問" },
  { id: "sw-sources", label: "本ページで参照した資料" },
];

const centerRows = [
  ["千葉市", "1人 3,100円（2時間）〜", "1人 6,400円（2時間）〜", "最低2時間分から、以後1時間毎。芝に関する対応は行っていない"],
  ["松戸市", "1時間1人当たり 1,600円〜（令和8年度単価）", "1時間1人当たり 1,900円〜（令和8年度単価）", "除草剤散布作業は受けていない。家事のお手伝いの「雑草取り」は2時間2,600円〜（1人当たり）"],
  ["つくば市", "草取り（手取り）作業員1人1時間あたり 1,416円（交通費込み）", "草刈り（機械刈り）作業員1人1時間あたり 1,688円〜（交通費・機械代・燃料代込み）", "通常2人以上で作業。繁忙期は2か月〜3か月待つことがある"],
  ["金沢市", "鎌を使った手むしり 1人1日（6〜7時間）9,124円（作業代・交通費500円・事務手数料の総額）", "作業代1時間1,580円、機械使用料1日当たり500円", "令和8年4月以降に作業した場合の金額。実際に作業した時間で計算"],
];

const calcRows = [
  ["つくば市", "2,832円", "1,416円×2時間（交通費込み）"],
  ["千葉市", "3,100円〜", "公式の「1人 3,100円（2時間）〜」"],
  ["松戸市", "3,200円〜", "1,600円×2時間"],
  ["金沢市", "換算なし", "手むしりは1人1日単位の金額（9,124円）で案内"],
];

const checkItems: Item[] = [
  {
    h: "手作業か機械かを伝えます",
    b: "4センターとも、手作業の草取りと機械の草刈りで単価が異なります。千葉市は手作業を「一般家庭のお庭、それほど広くない場所に適しています」と案内しています。庭の広さと、草の高さ・密度を伝えると、作業の方法と所要時間の見通しを聞きやすくなります。",
  },
  {
    h: "人数と最低作業時間を確認します",
    b: "料金は人数分かかります。つくば市は通常2人以上で作業し、千葉市は最低2時間分からです。1人あたりの単価だけでなく、何人で何時間の見込みかを確認します。",
  },
  {
    h: "草の処分の方法と費用を確認します",
    b: "金沢市は、ゴミ袋を用意すれば袋詰めまで行い、地域のごみの日に出せば回収は不要で処分費はかからないと案内しています。量が多い場合は2t車の回収が1回9,000円です。つくば市は、刈り取った草の分量により処分費用が別途必要としています。",
  },
];

const faqs: Faq[] = [
  {
    q: "シルバー人材センターの草むしりは、1時間いくらですか。",
    a: "2026年12月14日に確認した公式ページでは、手作業の除草は、つくば市が1人1時間1,416円（交通費込み）、松戸市が1人1時間1,600円から、千葉市が1人2時間3,100円からでした。金沢市は手むしりを1人1日（6〜7時間）9,124円と案内しています。センターごとに異なるため、依頼先の公式ページで確認します。",
  },
  {
    q: "草刈り機を使うと高くなりますか。",
    a: "4センターとも、機械の草刈りは手作業より単価が高く設定されています。千葉市は手作業1人3,100円（2時間）から、機械1人6,400円（2時間）からです。つくば市の機械刈りの単価には、機械代と燃料代が含まれています。",
  },
  {
    q: "除草剤の散布も頼めますか。",
    a: "松戸市シルバー人材センターは、除草剤散布作業は受けていないと案内しています。除草剤の散布を業者に頼む場合の料金は、除草剤の散布を業者に頼む費用のページで整理しています。",
  },
  {
    q: "すぐに来てもらえますか。",
    a: "つくば市シルバー人材センターは、剪定・草刈りの繁忙期には2か月〜3か月待つことがあると案内しています。草が伸びる時期より前に申し込むか、急ぐ場合は業者にも見積もりを取ります。",
  },
];

const sources: Source[] = [
  { org: "千葉市", title: "シルバー人材センターへのご入会とご利用", url: "https://www.city.chiba.jp/hokenfukushi/koreishogai/korei/sileverjinnzai.html" },
  { org: "公益社団法人松戸市シルバー人材センター", title: "お仕事の紹介", url: "https://webc.sjc.ne.jp/matsudo/job2_3" },
  { org: "公益社団法人つくば市シルバー人材センター", title: "家庭の仕事（お庭・植木の手入れ）", url: "https://www.tsukuba-sjc.or.jp/job/house/01.html" },
  { org: "公益社団法人金沢市シルバー人材センター", title: "よくあるご質問", url: "https://webc.sjc.ne.jp/kanazawa/job2_8" },
  { org: "厚生労働省・公益社団法人全国シルバー人材センター事業協会", title: "シルバー人材センターの適正就業ガイドライン（2016年9月9日・PDF）", url: "https://www.mhlw.go.jp/file/05-Shingikai-12602000-Seisakutoukatsukan-Sanjikanshitsu_Roudouseisakutantou/shiryou7_2.pdf", checked: "2026年12月31日" },
];

export default function SilverCenterWeedingPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "シルバー人材センターに草むしり・草刈りを頼む料金" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        シルバー人材センターの草むしり（手作業の除草）の料金は、面積あたりではなく「作業員1人あたりの時間・日の単価×人数×作業時間」で決まります。2026年12月14日に千葉市・松戸市・つくば市・金沢市の4センターの公式ページを確認したところ、手作業の単価は1人1時間あたり1,416円（つくば市）から1,600円（松戸市）の範囲で、草刈り機を使う作業はいずれも手作業より高く設定されていました。
        1人2時間の手作業に換算すると、つくば市2,832円、千葉市3,100円から、松戸市3,200円からです。金沢市は手むしりを1人1日（6〜7時間）9,124円と案内しています。
        草の処分は、袋詰めして地域のごみの日に出せば処分費がかからない場合（金沢市）と、分量に応じて別途かかる場合（つくば市）があります。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="sw-table" title="4センターの草むしり・草刈りの単価">
        <P>
          当サイトで4センターの公式ページを開き、手作業の除草と、機械を使う草刈りの単価を並べました。
        </P>
        <DataTable head={["センター", "手作業（草取り・草むしり）", "機械（草刈り）", "備考"]} rows={centerRows} min={760} />
        <After>
          表示は2026年12月14日時点のものです。千葉市の単価は、千葉市の公式ページ（シルバー人材センターの利用案内・2026年12月1日更新）で確認しました。料金は依頼内容により変わり、いずれも「〜」の付いた額は最低額の目安です。
        </After>
      </Section>

      <Section id="sw-calc" title="1人2時間の手作業に換算した額">
        <DataTable head={["センター", "1人2時間の換算", "計算のもと"]} rows={calcRows} min={520} />
        <After>
          「1人2時間の換算」は、公式の単価をもとに当サイトで計算した額です。千葉市は最低2時間分からのため、2時間でそろえました。実際の請求は人数分になり、つくば市は通常2人以上で作業します。
        </After>
        <Note>
          草むしりを便利屋・造園業者に頼む場合の料金は、10㎡あたりの目安で比べた
          <L href="/guide/weeding-cost/">草むしりを便利屋・業者に頼む料金</L>
          で整理しています。
        </Note>
      </Section>

      <Section id="sw-dispose" title="むしった草の処分と、引き受けない作業">
        <P>
          金沢市シルバー人材センターは、むしった草はゴミ袋を用意すれば袋詰めまで行い、地域のごみの日に数個ずつ出せばセンターの回収は不要で、処分費はかからないと案内しています。ごみの量が多い場合は2t車で回収し、1回9,000円です。つくば市は、作業で出た枝葉や刈り取った草の分量により、処分費用が別途必要としています。
        </P>
        <P last>
          引き受けない作業も、センターごとに案内があります。千葉市は芝に関する対応を行っておらず、松戸市は除草剤散布作業を受けていません。芝の手入れは
          <L href="/guide/lawn-mowing-cost/">芝刈りを業者に頼む料金</L>
          、除草剤の散布は
          <L href="/guide/herbicide-spraying-cost/">除草剤の散布を業者に頼む費用</L>
          を参考にしてください。
        </P>
      </Section>

      <Section id="sw-ukeoi" title="草むしりは「請負」。当日の細かい指示はできない">
        <P>
          厚生労働省と全国シルバー人材センター事業協会のガイドライン（2016年9月）は、除草を、仕事の完成を目的とする「請負」の業務例に挙げています。請負では、会員が自らの裁量で作業を進めるため、依頼した人は会員に指揮命令できません。仕事の分担や段取りも、会員が管理します。
        </P>
        <P last>
          作業の手順や時間を、当日に会員へ指示する頼み方は、請負の形に合いません。残したい草花や、草を取る範囲は、申し込みと見積もりのときにセンターへ伝えておきます。作業に必要な道具は、センターと会員の側で用意するのが請負の条件とされています。
        </P>
      </Section>

      <Section id="sw-check" title="依頼の前に確認すること">
        <Cards items={checkItems} alt />
        <After>
          シルバー人材センターへの依頼の流れと、造園業者との使い分けは
          <L href="/guide/silver-center/">庭の手入れをシルバー人材センターに依頼する場合</L>
          で解説しています。
        </After>
      </Section>

      <Section id="sw-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="sw-sources" title="本ページで参照した資料">
        <SourceList sources={sources} checked={CHECKED_LABEL} />
      </Section>

      <Related
        links={[
          { href: "/guide/silver-center/", label: "庭の手入れをシルバー人材センターに依頼する場合" },
          { href: "/guide/silver-center-pine/", label: "シルバー人材センターに松の剪定を頼む料金" },
          { href: "/guide/weeding-cost/", label: "草むしりを便利屋・業者に頼む料金" },
          { href: "/guide/grass-cutting/", label: "庭・空き地の草刈り" },
          { href: "/guide/weed-control/", label: "庭の雑草対策" },
        ]}
      />

      <Cta
        text="シルバー人材センターの料金はセンターごとに異なります。人数・作業時間・草の処分の扱いを確認し、急ぐ場合や広い場所は業者の見積もりとも比べることをおすすめします。"
        updatedLabel={CHECKED_LABEL}
      />
    </article>
  );
}
