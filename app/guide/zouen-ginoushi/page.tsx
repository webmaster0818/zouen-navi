import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, articleJsonLd, Cards, Cta, DataTable, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Toc,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/zouen-ginoushi/";
const UPDATED_LABEL = "2026年12月30日";
const UPDATED_ISO = "2026-12-30";
const SOURCES_CHECKED = "2026年12月13日、国土交通省の国家資格等一覧は2026年12月30日";
const TITLE = "造園技能士とは｜1級・2級・3級の試験内容の違いと、庭の手入れを頼むときの見方";
const DESC =
  "造園技能士は、国家検定「技能検定」の造園職種に合格した人だけが名乗れる名称です。1級は実務経験7年以上・竹垣や小透かし剪定を含む実技が課されます。等級別の試験内容、受検資格、業者を選ぶときの確認点を、厚生労働省などの公表資料（2026年12月13日確認）で整理します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "造園技能士の等級別の試験内容と、業者を選ぶときの確認点を公表資料をもとに整理しています。",
  },
};

const toc = [
  {
    "id": "gi-what",
    "label": "造園技能士とは"
  },
  {
    "id": "gi-grade",
    "label": "1級・2級・3級の試験内容の違い"
  },
  {
    "id": "gi-exam",
    "label": "受検資格・手数料・合格基準"
  },
  {
    "id": "gi-ask",
    "label": "庭の手入れを頼むときの見方"
  },
  {
    "id": "gi-diff",
    "label": "造園施工管理技士・樹木医との違い"
  },
  {
    "id": "gi-permit",
    "label": "建設業許可での扱い（造園工事業の技術者）"
  },
  {
    "id": "gi-faq",
    "label": "よくある質問"
  },
  {
    "id": "gi-sources",
    "label": "本ページで参照した資料"
  }
];

const whatItems: Item[] = [
  {
    "h": "造園工事の施工に必要な技能と知識を評価する検定です",
    "b": "厚生労働省のポータルサイト「技のとびら」は、造園職種を「造園の設計図に基づく造園工事の施工に必要な技能・知識を対象としています」と説明しています。庭造りに加え、公園緑地や街並みの計画も造園の役割に挙げられています。"
  },
  {
    "h": "合格者だけが名乗れる名称です",
    "b": "厚生労働省は、名称独占のため、技能検定の合格者以外は「技能士」と名乗ることができないと説明しています。合格者には合格証書が交付され、厚生労働大臣から技能士章が交付されます。"
  },
  {
    "h": "会社ではなく、個人に与えられます",
    "b": "技能検定を受けるのは個人です。「造園技能士が在籍」という表示は、その会社に合格者がいることを示すもので、自分の庭を担当する人が合格者であるとは限りません。"
  }
];

const gradeRows = [
  [
    "1級",
    "竹垣製作、蹲踞・飛石・延段敷設、景石・植栽配置、小透かし剪定",
    "3時間／3時間30分",
    "10分"
  ],
  [
    "2級",
    "四つ目垣製作、縁石・飛石・敷石敷設、築山、植栽",
    "2時間30分／3時間",
    "7分30秒"
  ],
  [
    "3級",
    "竹垣製作、縁石敷設、敷石敷設、植栽",
    "2時間／2時間30分",
    "5分"
  ]
];

const examRows = [
  [
    "1級",
    "7年",
    "2級合格後2年、3級合格後4年",
    "真偽式・多肢択一式 50問"
  ],
  [
    "2級",
    "2年",
    "3級合格後0年",
    "真偽式・多肢択一式 50問"
  ],
  [
    "3級",
    "年数の条件なし（造園に関する実務経験がある場合に限る）",
    "—",
    "真偽式 30問"
  ]
];

const askItems: Item[] = [
  {
    "h": "担当する人の等級を聞きます",
    "b": "「技能士がいますか」ではなく、「当日作業する方は、造園技能士の何級をおもちですか」と聞くと、会社の説明と担当者の説明を分けて確認できます。剪定や竹垣、石の配置など、実技試験の内容に近い作業を頼む場合の目安になります。"
  },
  {
    "h": "草刈りや伐採では、別の点も確認します",
    "b": "造園技能士の実技の概要は、庭をつくる作業と剪定が中心で、草刈りや高い木の伐採は含まれていません。伐採を頼む場合は、作業の方法、使う機械、建物や隣地への養生、損害が出た場合の補償を合わせて確認します。"
  },
  {
    "h": "金額の大きい工事では、会社の許可を確認します",
    "b": "国土交通省によると、建築一式工事以外の工事で、1件の請負代金が500万円（税込）以上になる場合は、建設業の許可が必要です。技能士の資格は個人の技能を示すもので、会社の許可の代わりにはなりません。"
  }
];

const diffRows = [
  [
    "造園技能士",
    "国家検定（厚生労働省が所管する技能検定）",
    "造園工事の作業をする技能",
    "剪定・竹垣・植栽などの手作業の仕上がりを重視するとき"
  ],
  [
    "造園施工管理技士",
    "国家資格（建設業法にもとづく技術検定）",
    "工事の計画・工程・品質・安全の管理",
    "庭全体の改修など、規模の大きい工事を頼むとき"
  ],
  [
    "樹木医",
    "民間資格（日本緑化センターの認定）",
    "樹木の診断・治療",
    "木が弱っている原因や、残せるかどうかを知りたいとき"
  ]
];

const permitRows = [
  ["1級造園技能士", "なれる（合格後の実務経験の条件なし）", "一覧で対象になっていない"],
  ["2級造園技能士", "合格後、造園工事の実務経験3年以上でなれる（平成16年4月1日時点で合格していた人は1年以上）", "一覧で対象になっていない"],
  ["3級造園技能士", "一覧に記載なし", "一覧に記載なし"],
  ["1級造園施工管理技士", "なれる", "なれる"],
  ["2級造園施工管理技士", "なれる", "一覧で対象になっていない"],
];

const faqs: Faq[] = [
  {
    "q": "造園技能士は国家資格ですか。",
    "a": "技能検定は、働くうえで必要とされる技能の習得レベルを評価する国家検定制度です。造園職種の試験に合格すると合格証書が交付され、「造園技能士」と名乗ることができます。名称独占のため、合格者以外は技能士と名乗れません。"
  },
  {
    "q": "造園技能士がいない業者には、剪定を頼まないほうがよいですか。",
    "a": "技能検定は技能の程度を示す制度で、技能士がいるかどうかだけで業者の良し悪しが決まるものではありません。等級のほか、作業の内容を書いた見積書、過去の作業の説明、事故の際の補償を合わせて比べます。"
  },
  {
    "q": "造園技能士の1級と2級は、何が違いますか。",
    "a": "1級は実務経験のみの場合で7年以上、2級は2年以上の経験が必要です。令和8年度前期の概要では、1級の作業に竹垣製作、蹲踞・飛石・延段の敷設、景石・植栽の配置、小透かし剪定が含まれ、2級は四つ目垣製作、縁石・飛石・敷石の敷設、築山、植栽です。"
  },
  {
    "q": "造園技能士と造園施工管理技士の違いは何ですか。",
    "a": "造園技能士は、竹垣・植栽・剪定などの作業の技能を評価する技能検定の合格者です。造園施工管理技士は、工事の計画・工程・品質・安全の管理を対象とする技術検定の資格です。国土交通省の一覧では、1級造園施工管理技士は特定建設業の造園工事業の技術者（営業所専任技術者・監理技術者）になれますが、1級造園技能士がなれるのは一般建設業の技術者（営業所専任技術者・主任技術者）までです。"
  },
  {
    "q": "造園技能士の合格者はどのくらいいますか。",
    "a": "厚生労働省の公表では、令和7年度の造園職種の受検申請者数は3,580人、合格者数は2,173人でした。全等級を合わせた人数で、申請者数に対する合格者数の割合を当サイトで計算すると約61％です。等級別の内訳は、同じ表には掲載されていません。"
  }
];

const sources: Source[] = [
  {
    "org": "厚生労働省",
    "title": "技能検定制度について",
    "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/ability_skill/ginoukentei/index.html"
  },
  {
    "org": "厚生労働省",
    "title": "技能検定を受検するメリット",
    "url": "https://www.mhlw.go.jp/stf/newpage_10610.html"
  },
  {
    "org": "厚生労働省",
    "title": "令和7年度「技能検定」の実施状況を公表します（PDF）",
    "url": "https://www.mhlw.go.jp/content/11806001/001737198.pdf"
  },
  {
    "org": "厚生労働省 技のとびら",
    "title": "造園技能士",
    "url": "https://waza.mhlw.go.jp/shokushu/list/zouen.html"
  },
  {
    "org": "中央職業能力開発協会",
    "title": "令和8年度 技能検定 受検案内 全等級用（PDF）",
    "url": "https://www.javada.or.jp/jigyou/gino/pdf/R08_ginoukentei.pdf"
  },
  {
    "org": "中央職業能力開発協会",
    "title": "令和8年度（前期）技能検定実技試験問題の概要（PDF）",
    "url": "https://www.javada.or.jp/jigyou/gino/giken/pdf/R08_zenki_jitsugi1.pdf"
  },
  {
    "org": "中央職業能力開発協会",
    "title": "令和8年度（前期）実施職種（作業）一覧（PDF）",
    "url": "https://www.javada.or.jp/jigyou/gino/giken/pdf/R08_zenki_ichiran.pdf"
  },
  {
    "org": "国土交通省",
    "title": "建設業法における配置技術者となり得る国家資格等一覧（2025年12月18日施行）（PDF）",
    "url": "https://www.mlit.go.jp/totikensangyo/const/content/001619998.pdf"
  },
  {
    "org": "国土交通省",
    "title": "建設業の許可とは",
    "url": "https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "1級造園施工管理技術検定",
    "url": "https://www.jctc.jp/exam/zouen-1/"
  }
];

export default function ZouenGinoushiPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "造園技能士とは" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        造園技能士とは、国家検定である技能検定の「造園」職種（造園工事作業）に合格した人が名乗れる名称です。等級は1級・2級・3級があり、合格者以外は「技能士」と名乗れません。
        1級は実務経験のみの場合で7年以上、2級は2年以上の経験が受検の条件です。実技試験では、竹垣や飛石、植栽などの作業を時間内に行います。
        個人に与えられる資格のため、業者に依頼するときは、実際に作業をする人が何級をもっているかを確認します。
        工事の管理を対象とする造園施工管理技士とは別の資格で、建設業許可で認められる範囲も異なります。
        本ページでは、等級ごとの違い、受検資格、庭の手入れを頼むときの見方、建設業許可での扱いを、公表資料をもとに整理します。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="gi-what" title="造園技能士とは">
        <Cards items={whatItems} />
      </Section>

      <Section id="gi-grade" title="1級・2級・3級の試験内容の違い">
        <P>
          実技試験は、作業をして庭の一部をつくる「製作等作業試験」と、枝葉を見て樹種名を答える「判断等試験」の2つです。中央職業能力開発協会が公表した令和8年度前期の試験問題の概要をもとに、等級別に整理しました。
        </P>
        <DataTable head={["等級", "作業の内容", "標準時間／打切り時間", "樹種名の判定"]} rows={gradeRows} />
        <After>
          3つの等級の概要のうち、作業の内容に剪定が書かれているのは1級の「小透かし剪定」のみです。2級と3級は、竹垣・石の敷設・植栽などの庭をつくる作業が中心です。剪定の技能を重視して業者を選ぶ場合は、等級を確認する意味があります。
        </After>
      </Section>

      <Section id="gi-exam" title="受検資格・手数料・合格基準">
        <DataTable head={["等級", "必要な実務経験（実務経験のみの場合）", "下位の級に合格した後", "学科試験"]} rows={examRows} />
        <After>
          関連する学科の卒業や職業訓練の修了により、必要な年数は短くなります。合格基準は100点満点で、原則として実技が60点以上、学科が65点以上です。受検手数料の目安は学科3,100円・実技18,200円で、都道府県によって異なる場合があります（令和8年度）。
        </After>
        <Note>
          令和8年度は、1級と2級が前期、3級が前期と後期の実施職種に含まれています。前期の申請受付は4月6日〜17日、後期は10月5日〜16日でした。都道府県によって試験を実施しない職種があるため、申請の前に都道府県職業能力開発協会へ確認してください。
        </Note>
      </Section>

      <Section id="gi-ask" title="庭の手入れを頼むときの見方">
        <Cards items={askItems} alt />
        <After>
          見積書の読み方は
          <L href="/area/kobe/">見積書の読み方と書面の確認</L>
          、掲載業者の料金は
          <L href="/cost/price/">造園・庭の手入れの費用</L>
          で解説しています。
        </After>
      </Section>

      <Section id="gi-diff" title="造園施工管理技士・樹木医との違い">
        <DataTable head={["資格", "種類", "対象となる能力", "確認する場面"]} rows={diffRows} />
        <After>
          施工管理の資格の詳細は
          <L href="/guide/zouen-sekou-kanri/">造園施工管理技士とは</L>
          、木の診断を頼む場合は
          <L href="/guide/tree-doctor/">樹木医に相談する場面</L>
          で解説しています。
        </After>
      </Section>

      <Section id="gi-permit" title="建設業許可での扱い（造園工事業の技術者）">
        <P>
          造園工事業の許可を受けた会社は、営業所と工事の現場に、条件を満たす技術者を置きます。国土交通省の「建設業法における配置技術者となり得る国家資格等一覧」（2025年12月18日施行）では、造園技能士の1級と2級が、一般建設業の技術者になれる資格に含まれています。
        </P>
        <DataTable
          head={["資格", "一般建設業（営業所専任技術者・主任技術者）", "特定建設業（営業所専任技術者・監理技術者）"]}
          rows={permitRows}
        />
        <After>
          特定建設業の許可が関わるのは、元請の会社が大きな金額の下請契約を結ぶ工事です。金額の基準と許可の区分は
          <L href="/guide/zouen-kouji-gyou/">造園工事業とは</L>
          で解説しています。
        </After>
      </Section>

      <Section id="gi-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="gi-sources" title="本ページで参照した資料">
        <SourceList sources={sources} checked={SOURCES_CHECKED} />
      </Section>

      <Related
        links={[
  {
    "href": "/guide/zouen-sekou-kanri/",
    "label": "造園施工管理技士とは"
  },
  {
    "href": "/guide/tree-doctor/",
    "label": "樹木医に相談する場面"
  },
  {
    "href": "/guide/sentei-shikaku/",
    "label": "剪定の資格"
  },
  {
    "href": "/area/chiba/",
    "label": "資格と許可の確認方法"
  },
  {
    "href": "/cost/pruning-price/",
    "label": "庭木の剪定費用"
  },
  {
    "href": "/guide/pine-pruning-cost/",
    "label": "松の剪定を業者に頼む費用"
  },
  {
    "href": "/service/japanese-garden/",
    "label": "和庭園の作り方"
  }
]}
      />

      <Cta
        text="資格は業者を比べる目安の一つです。作業する人の資格と、見積もりの内容を合わせて、複数の業者を比べることをおすすめします。"
        updatedLabel={UPDATED_LABEL}
      />
    </article>
  );
}
