import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, Cards, Cta, DataTable, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Steps, Toc, articleJsonLd,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/tree-doctor-exam/";
const UPDATED_LABEL = "2026年12月14日";
const UPDATED_ISO = "2026-12-14";
const TITLE = "樹木医になるには｜試験（第1次審査・樹木医研修）の受験資格と費用、樹木医補の優遇";
const DESC =
  "樹木医になるには、日本緑化センターの第1次審査（選抜試験）に合格し、第2次審査（樹木医研修と資格審査）を経て登録します。受験資格は業務経歴5年以上、樹木医補は1年以上。令和8年度の日程、受験手数料19,000円・研修費120,000円、樹木医補の認定要件を公式ページ（2026年12月14日確認）で整理します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "樹木医の試験の流れ、受験資格、費用と、樹木医補の認定要件を日本緑化センターの公式ページをもとに整理しています。",
  },
};

const toc = [
  { id: "te-what", label: "樹木医とは" },
  { id: "te-flow", label: "樹木医になるまでの流れ" },
  { id: "te-req", label: "受験資格と試験の内容" },
  { id: "te-cost", label: "受験手数料・研修費と費用の合計" },
  { id: "te-ho", label: "樹木医補とは" },
  { id: "te-faq", label: "よくある質問" },
  { id: "te-sources", label: "本ページで参照した資料" },
];

const whatItems: Item[] = [
  {
    h: "樹木の診断・治療や保護・管理を行う専門家です",
    b: "日本緑化センターは、樹木医を、樹木の調査・研究、診断・治療、公園緑地の計画・設計・設計監理などを通して、樹木の保護・育成・管理や、落枝・倒木による被害の抑制、後継樹の育成、知識の普及・指導などを行う専門家と説明しています。",
  },
  {
    h: "日本緑化センターが認定する民間資格です",
    b: "樹木医の資格審査・証明事業は、平成3年度の樹木医制度の発足以来、日本緑化センターが実施している民間資格です。現在は同センターの公益事業（緑化専門技術者養成認定事業）として実施されています。",
  },
  {
    h: "「樹木医」の名称は登録商標です",
    b: "「樹木医」の名称は商標登録（登録第3293778号）されており、同センターの資格審査に合格し、登録した者のみが使用できます。",
  },
];

const flowItems: Item[] = [
  { h: "公募（5月1日〜6月15日）", b: "令和8年度の申込期間は令和8年5月1日〜6月15日（締切日消印有効）でした。" },
  { h: "第1次審査（選抜試験）", b: "業績審査と筆記試験で、樹木医研修の受講者を90〜100名選抜します。令和8年度は7月12日（日）に、北海道・仙台・東京・名古屋・大阪・福岡の6会場で行われました。合格発表は8月末頃です。" },
  { h: "第2次審査（樹木医研修）", b: "講義の動画配信（2週間程度）と、茨城県つくば市での6日間の実習を組み合わせて行います。実習中に16科目の筆記試験と樹種の識別に関する適性試験、研修最終日に面接試験があります。" },
  { h: "資格審査・合格通知", b: "樹木医制度審議会が総合的に評価して合格者を決め、11月中旬頃に研修受講者全員へ書面で通知します。" },
  { h: "登録・認定証の授与（12月1日付け）", b: "合格者は登録申請書を提出し、12月1日付けで樹木医として認定・登録されます。登録は5年ごとに更新が必要で、条件は樹木医CPD 100単位以上/5年の取得です。" },
];

const reqRows = [
  ["一般の応募者", "業務経歴5年以上（令和5年度に7年から5年に短縮）"],
  ["樹木医補の認定者", "認定後の業務経歴1年以上"],
  ["業務経歴に含まれる実務", "樹木の調査・研究、診断・治療、保護・育成・管理、公園緑地の計画・設計・設計監理、緑化樹木や果樹の生産等に関する実務あるいは研究"],
  ["択一式試験（90分間）", "35問。一般教養（倫理を含む）、研修科目に関係する専門分野、高等学校の生物の知識などから出題"],
  ["論述式試験（90分間）", "3問。知識・技術・文章能力を審査"],
];

const costRows = [
  ["受験手数料（樹木医補の認定を受けていない方）", "19,000円（税込）"],
  ["受験手数料（樹木医補の認定を受けている方）", "16,000円（税込）"],
  ["研修費（第2次審査）", "120,000円（税込）。往復の交通費、宿泊費等は別途"],
  ["『最新・樹木医の手引き 改訂4版』（持っていない場合）", "8,500円＋税"],
];

const sumRows = [
  ["樹木医補の認定を受けていない方", "148,350円", "19,000円＋120,000円＋9,350円"],
  ["樹木医補の認定を受けている方", "145,350円", "16,000円＋120,000円＋9,350円"],
];

const faqs: Faq[] = [
  {
    q: "樹木医は国家資格ですか。",
    a: "国家資格ではありません。日本緑化センターは、樹木医の資格審査・証明事業を、同センターが実施している民間資格と説明しています。平成8年度からは農林水産大臣の認定を受けていましたが、民間技能審査事業認定制度は平成12年度末で廃止されました。",
  },
  {
    q: "未経験でも樹木医の試験を受けられますか。",
    a: "第1次審査の応募には、樹木の調査・研究、診断・治療、保護・育成・管理などに関する業務経歴が5年以上必要です。樹木医補の認定を受けている場合は、認定後の業務経歴1年以上で応募できます。",
  },
  {
    q: "試験はいつ行われますか。",
    a: "令和8年度は、第1次審査（選抜試験）が7月12日（日）、第2次審査の実習及び資格審査が第1期9月28日〜10月3日、第2期10月12日〜10月17日でした。申込期間は5月1日〜6月15日です。",
  },
  {
    q: "樹木医補になるには、どうすればよいですか。",
    a: "日本緑化センターに補資格養成機関として認定・登録された大学等を卒業し、在学中に指定分野の科目（講義科目6分野14単位以上、実験・実習科目4分野4科目以上）を履修したうえで申請し、審査に合格すると認定されます。",
  },
];

const sources: Source[] = [
  { org: "一般財団法人 日本緑化センター", title: "樹木医制度", url: "https://www.jpgreen.or.jp/treedoctor/index.html" },
  { org: "一般財団法人 日本緑化センター", title: "樹木医になるまで", url: "https://www.jpgreen.or.jp/treedoctor/treedoctor2.html" },
  { org: "一般財団法人 日本緑化センター", title: "選抜試験と樹木医研修", url: "https://www.jpgreen.or.jp/treedoctor/treedoctor3.html" },
  { org: "一般財団法人 日本緑化センター", title: "都道府県別樹木医登録者数／樹木医研修受講応募者の皆さまへ", url: "https://www.jpgreen.or.jp/treedoctor/treedoctor1.html" },
  { org: "一般財団法人 日本緑化センター", title: "樹木医補資格認定制度", url: "https://www.jpgreen.or.jp/jyumokuiho/index.html" },
];

export default function TreeDoctorExamPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "樹木医になるには" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        樹木医になるには、一般財団法人日本緑化センターが実施する樹木医資格審査に合格し、樹木医として登録される必要があります。審査は、第1次審査（研修受講者選抜試験）と、第2次審査（樹木医研修と資格審査）の2段階です。
        第1次審査の応募には、樹木の診断・治療や保護・管理などの業務経歴が5年以上必要です。大学等で所定の科目を修めて認定される樹木医補は、認定後1年以上で応募できます。
        令和8年度の受験手数料は19,000円（樹木医補は16,000円）、研修費は120,000円（いずれも税込）でした。本ページでは、流れ・受験資格・費用と樹木医補の要件を整理します。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="te-what" title="樹木医とは">
        <Cards items={whatItems} />
        <After>
          庭木や古木の診断を樹木医に依頼する場面は
          <L href="/guide/tree-doctor/">樹木医に相談する場面</L>
          で解説しています。
        </After>
      </Section>

      <Section id="te-flow" title="樹木医になるまでの流れ">
        <Steps items={flowItems} />
      </Section>

      <Section id="te-req" title="受験資格と試験の内容">
        <DataTable head={["項目", "日本緑化センターの案内"]} rows={reqRows} min={520} />
        <After>
          業務経歴には例外もあり、詳しくは同センターの「樹木医Q&A」で案内されています。第2次審査の研修科目は、樹木の分類・生理、土壌の診断、病害・虫害の診断と防除、腐朽病害の診断と対策、幹の外科技術と機器による診断、樹木の移植法、総合診断などの16科目です。
        </After>
      </Section>

      <Section id="te-cost" title="受験手数料・研修費と費用の合計">
        <DataTable head={["費用の項目（令和8年度）", "金額"]} rows={costRows} min={520} />
        <P>
          第1次審査に合格して研修を受け、手引を新たに購入する場合の合計を、当サイトで計算しました（手引は8,500円に消費税10%を加えた9,350円として計算）。
        </P>
        <DataTable head={["区分", "合計", "内訳"]} rows={sumRows} min={520} />
        <Note>
          この合計には、つくば市での実習に通う往復の交通費と宿泊費は含まれていません。登録後は、5年ごとの登録更新のために樹木医CPDの単位取得が必要です。
        </Note>
      </Section>

      <Section id="te-ho" title="樹木医補とは">
        <P>
          樹木医補は、樹木医が行う樹木の保護・育成・管理の業務を補佐する能力が求められる資格です。日本緑化センターに補資格養成機関として認定・登録された大学等を卒業し、在学期間内に申請に必要な科目を履修した方が、申請して審査に合格すると認定されます。
        </P>
        <P last>
          必要な科目は、各補資格養成機関が認定を受けた「分野別科目対応表」のうち、講義科目6分野14単位以上、実験・実習科目4分野4科目以上です。認定は4月期と10月期の申請があり、認定証は4月期が5月中旬頃、10月期が11月中旬頃に交付されます。樹木医補に認定されると、樹木医の第1次審査の業務経歴が5年から1年に短縮され、受験手数料も優遇されます（19,000円→16,000円）。
        </P>
      </Section>

      <Section id="te-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="te-sources" title="本ページで参照した資料">
        <SourceList sources={sources} checked={UPDATED_LABEL} />
      </Section>

      <Related
        links={[
          { href: "/guide/tree-doctor/", label: "樹木医に相談する場面" },
          { href: "/guide/zouen-ginoushi/", label: "造園技能士とは" },
          { href: "/guide/zouen-sekou-kanri/", label: "造園施工管理技士とは" },
          { href: "/guide/zouen-kouji-gyou/", label: "造園工事業とは" },
          { href: "/guide/pine-care/", label: "庭の松の手入れ" },
        ]}
      />

      <Cta
        text="試験の日程・手数料は年度ごとに変わることがあります。応募の前に、日本緑化センターの最新の受験の手引きを確認してください。"
        updatedLabel={UPDATED_LABEL}
      />
    </article>
  );
}
