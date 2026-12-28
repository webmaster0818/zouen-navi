import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, Cards, Cta, DataTable, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Toc, articleJsonLd,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/sentei-shikaku/";
const UPDATED_LABEL = "2026年12月28日";
const UPDATED_ISO = "2026-12-28";
const META_TITLE = "緑地樹木剪定士・街路樹剪定士の受験資格と費用｜剪定の資格の違い";
const TITLE = "剪定の資格｜街路樹剪定士・緑地樹木剪定士の受験資格と試験・費用、造園技能士との関係";
const DESC =
  "緑地樹木剪定士は、有効な街路樹剪定士だけが受講・受験でき、費用は一般で受講料28,600円・受験料7,700円です。街路樹剪定士は1級造園技能士、2級取得後2年以上、実務7年以上のいずれかが受験の条件です。試験内容、更新料、造園技能士との関係を整理します（2026年12月14日確認）。";

export const metadata: Metadata = {
  title: META_TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: META_TITLE,
    description: "街路樹剪定士・緑地樹木剪定士の受験資格と試験、費用を日本造園建設業協会の公式ページをもとに整理しています。",
  },
};

const toc = [
  { id: "ss-list", label: "剪定に関わる主な資格" },
  { id: "ss-gairo", label: "街路樹剪定士の受験資格と試験" },
  { id: "ss-ryokuchi", label: "緑地樹木剪定士の受験資格と試験" },
  { id: "ss-cost", label: "受験料・更新料の比較" },
  { id: "ss-ask", label: "庭木の剪定を頼むときの見方" },
  { id: "ss-faq", label: "よくある質問" },
  { id: "ss-sources", label: "本ページで参照した資料" },
];

const listRows = [
  ["街路樹剪定士", "一般社団法人 日本造園建設業協会", "街路樹", "1級造園技能士、2級造園技能士で取得後2年以上の剪定業務経験、または植栽工事・剪定業務の実務経験7年以上"],
  ["緑地樹木剪定士", "一般社団法人 日本造園建設業協会", "公園・緑地の樹木", "有効な街路樹剪定士であること（研修会の受講が受験の条件）"],
  ["造園技能士（1級・2級・3級）", "国家検定「技能検定」の造園職種", "造園の作業全般", "等級ごとの条件は造園技能士のページで解説"],
];

const gairoItems: Item[] = [
  {
    h: "樹木の専門知識と剪定技能をあわせ持つ資格です",
    b: "日本造園建設業協会は、街路樹剪定士を、樹木の生理・生態や街路樹に関する専門知識と、伝統的な職人芸とも言える剪定技能を併せ持ったスペシャリストと説明しています。",
  },
  {
    h: "研修会の受講は誰でもできます",
    b: "街路樹剪定士研修会の受講資格は問われません。研修内容は約290分で、学科（街路樹に関する基本的事項、剪定、病虫害、植栽基盤整備、安全衛生管理、ケーススタディ）と、剪定・安全衛生の実技です。",
  },
  {
    h: "認定試験には資格・経験の条件があります",
    b: "研修会とフルハーネス型墜落制止用器具の特別教育を受講したうえで、1級造園技能士、2級造園技能士で取得後2年以上の剪定業務経験、または植栽工事・剪定業務の実務経験7年以上のいずれかに当てはまる人が受験できます。学科試験は研修テキストからの4者択一20問です。",
  },
];

const ryokuchiItems: Item[] = [
  {
    h: "公園・緑地の多様な樹木を対象にする資格です",
    b: "日本造園建設業協会は、街路樹剪定士の資格制度を拡大し、公園や緑地の樹木管理の要望に応えるため、緑地樹木剪定士の資格制度を創設しました。同協会のFAQでは、街路樹剪定士の上位資格という位置付けではないと説明しています。",
  },
  {
    h: "研修は映像講義、試験はCBT方式です",
    b: "研修会は送付されたテキストをもとに映像講義（約240分）を視聴して受講します。認定試験は、全国340か所以上のテストセンターのコンピューター端末で、四者択一式25問を60分間で解答します。",
  },
  {
    h: "2026年度は夏期と冬期の2回です",
    b: "冬期は、受講期間が2026年12月1日〜2027年1月5日、試験期間が2027年1月6日〜1月31日です（申込期間は2026年11月30日まで）。夏期は受講期間7月、試験期間8月でした。",
  },
];

const costRows = [
  ["街路樹剪定士 学科試験受験料", "一律 5,500円（税込）"],
  ["街路樹剪定士 実技試験受験料", "一律 11,000円（税込）"],
  ["街路樹剪定士 研修会の受講料", "各会場を実施する支部へ問い合わせ"],
  ["街路樹剪定士 更新料（5年ごと）", "14,300円（税込）。オンラインで受講できない場合 15,950円"],
  ["緑地樹木剪定士 受講料", "一般 28,600円／日造協会員 12,100円（税込・テキスト代含）"],
  ["緑地樹木剪定士 受験料", "一律 7,700円（税込）"],
  ["緑地樹木剪定士 登録認定料", "11,000円（税込）。有効期限までの期間により減額"],
];

const sumRows = [
  ["街路樹剪定士（研修会の受講料を除く）", "16,500円", "学科5,500円＋実技11,000円"],
  ["緑地樹木剪定士（一般・有効期限まで5〜4年の場合）", "47,300円", "受講料28,600円＋受験料7,700円＋登録認定料11,000円"],
];

const askItems: Item[] = [
  {
    h: "資格は作業の技能を判断する材料の一つです",
    b: "街路樹剪定士・緑地樹木剪定士は、街路樹や公園・緑地の樹木を対象にした資格です。個人の庭木の剪定を頼むときは、資格の有無だけでなく、同じ樹種の作業経験や、作業範囲・処分費の扱いもあわせて確認します。",
  },
  {
    h: "認定証と有効期限を確認できます",
    b: "どちらの資格も登録認定の有効期間は5年間で、5年ごとに更新があります。資格を確認したい場合は、認定証の提示を依頼する方法があります。",
  },
];

const faqs: Faq[] = [
  {
    q: "剪定の資格は、未経験でも取れますか。",
    a: "街路樹剪定士研修会の受講資格は問われませんが、認定試験の受験には、1級造園技能士、2級造園技能士で取得後2年以上の剪定業務経験、または植栽工事・剪定業務の実務経験7年以上のいずれかが必要です。緑地樹木剪定士は、有効な街路樹剪定士であることが研修会の受講資格です。",
  },
  {
    q: "街路樹剪定士と緑地樹木剪定士は、どちらが上位の資格ですか。",
    a: "日本造園建設業協会のFAQでは、緑地樹木剪定士は街路樹剪定士を保有している方が受験できるものの、街路樹剪定士の上位資格という位置付けではないと説明しています。街路樹剪定士は街路樹、緑地樹木剪定士は公園や緑地の樹木が対象です。",
  },
  {
    q: "街路樹剪定士の試験はどこで受けられますか。",
    a: "研修会と認定試験は日本造園建設業協会の各支部で開催され、日時・会場・受講料は支部ごとに設定されます。2026年度は札幌市・水戸市・千葉市・名古屋市・京都市・大阪市・福岡市などで開催が案内されています。申し込みは各支部に問い合わせます。",
  },
  {
    q: "資格に有効期限はありますか。",
    a: "街路樹剪定士の登録認定の有効期間は5年間で、5年ごとに資格更新があります（更新料14,300円）。緑地樹木剪定士の有効期限は街路樹剪定士と共通で、街路樹剪定士の更新手続きで両方の資格を更新できます。",
  },
];

const sources: Source[] = [
  { org: "一般社団法人 日本造園建設業協会", title: "街路樹剪定士", url: "https://www.jalc.or.jp/training/sentei/" },
  { org: "一般社団法人 日本造園建設業協会", title: "緑地樹木剪定士", url: "https://www.jalc.or.jp/training/ryokuchi/" },
];

export default function SenteiShikakuPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "剪定の資格" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        緑地樹木剪定士と街路樹剪定士は、どちらも一般社団法人日本造園建設業協会が認定する剪定の資格です。緑地樹木剪定士は公園や緑地の樹木を対象とし、受講・受験できるのは有効な街路樹剪定士に限られます。費用は一般で受講料28,600円、受験料7,700円、合格後の登録認定料が11,000円（いずれも税込。登録認定料は有効期限までの期間により減額）です。
        先に取得する街路樹剪定士の認定試験は、研修会の受講に加え、1級造園技能士、2級造園技能士で取得後2年以上の剪定業務経験、または植栽工事・剪定業務の実務経験7年以上のいずれかが条件です。受験料は学科5,500円・実技11,000円（税込）です。
        どちらの資格も有効期間は5年間で、街路樹剪定士の更新手続きで両方の資格を更新できます（更新料14,300円）。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="ss-list" title="剪定に関わる主な資格">
        <DataTable head={["資格", "認定・実施", "対象", "受験の条件"]} rows={listRows} min={720} />
        <After>
          街路樹剪定士・緑地樹木剪定士は日本造園建設業協会の公式ページ（2026年12月14日確認）をもとに整理しました。造園技能士の等級ごとの試験内容と条件は
          <L href="/guide/zouen-ginoushi/">造園技能士とは</L>
          で解説しています。
        </After>
      </Section>

      <Section id="ss-gairo" title="街路樹剪定士の受験資格と試験">
        <Cards items={gairoItems} />
        <Note>
          実技研修の受講・実技試験の受験には、造園ワークポジショニング用器具等が必要です。持参物は各支部のリストで案内されています。
        </Note>
      </Section>

      <Section id="ss-ryokuchi" title="緑地樹木剪定士の受験資格と試験">
        <Cards items={ryokuchiItems} alt />
      </Section>

      <Section id="ss-cost" title="受験料・更新料の比較">
        <DataTable head={["項目", "日本造園建設業協会の案内"]} rows={costRows} min={520} />
        <P>
          資格を得るまでにかかる主な費用を、公式の金額をもとに当サイトで合計しました。
        </P>
        <DataTable head={["資格", "合計", "内訳"]} rows={sumRows} min={520} />
        <After>
          街路樹剪定士の研修会の受講料は支部ごとに設定されるため、合計に含めていません。一度納入した受講料・受験料は、原則として返金されず、次年度に持ち越すこともできません。
        </After>
      </Section>

      <Section id="ss-ask" title="庭木の剪定を頼むときの見方">
        <Cards items={askItems} />
        <After>
          剪定を業者に頼む費用は
          <L href="/cost/pruning-price/">庭木の剪定費用</L>
          、工事を管理する技術者の資格は
          <L href="/guide/zouen-sekou-kanri/">造園施工管理技士とは</L>
          で解説しています。
        </After>
      </Section>

      <Section id="ss-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="ss-sources" title="本ページで参照した資料">
        <SourceList sources={sources} checked="2026年12月14日" />
      </Section>

      <Related
        links={[
          { href: "/guide/zouen-ginoushi/", label: "造園技能士とは" },
          { href: "/guide/zouen-sekou-kanri/", label: "造園施工管理技士とは" },
          { href: "/guide/tree-doctor-exam/", label: "樹木医になるには" },
          { href: "/guide/zouen-kouji-gyou/", label: "造園工事業とは" },
          { href: "/guide/pine-pruning-cost/", label: "松の剪定を業者に頼む費用" },
          { href: "/guide/garden-designer-shikaku/", label: "ガーデンデザイナーの資格" },
        ]}
      />

      <Cta
        text="試験の日程・受験料は年度ごとに変わることがあります。受験の前に、日本造園建設業協会と各支部の最新の案内を確認してください。"
        updatedLabel="2026年12月14日"
      />
    </article>
  );
}
