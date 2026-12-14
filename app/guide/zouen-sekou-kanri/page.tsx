import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, articleJsonLd, Cards, Cta, DataTable, FaqList, GuideHeader, L, P, Related, Section, SourceList, Toc,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/zouen-sekou-kanri/";
const UPDATED_LABEL = "2026年12月13日";
const UPDATED_ISO = "2026-12-13";
const TITLE = "造園施工管理技士とは｜1級・2級の受検資格と合格率、庭の工事を頼むときの確認点";
const DESC =
  "造園施工管理技士は、造園工事の計画・工程・品質・安全を管理する国家資格です。第一次検定は1級19歳以上・2級17歳以上、第二次検定は合格後の実務経験が条件です。受検資格、合格率、造園技能士との違い、工事を頼むときの確認点を公表資料（2026年12月13日確認）で整理します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "造園施工管理技士の受検資格と合格率、庭の工事を頼むときの確認点を公表資料をもとに整理しています。",
  },
};

const toc = [
  {
    "id": "sk-what",
    "label": "造園施工管理技士とは"
  },
  {
    "id": "sk-exam",
    "label": "1級・2級の受検資格と手数料"
  },
  {
    "id": "sk-result",
    "label": "合格率と合格者の勤務先"
  },
  {
    "id": "sk-work",
    "label": "対象になる工事と、ならない工事"
  },
  {
    "id": "sk-ask",
    "label": "庭の工事を頼むときの見方"
  },
  {
    "id": "sk-faq",
    "label": "よくある質問"
  },
  {
    "id": "sk-sources",
    "label": "本ページで参照した資料"
  }
];

const whatItems: Item[] = [
  {
    "h": "建設業法にもとづく技術検定の資格です",
    "b": "全国建設研修センターの受検の手引は、1級造園施工管理技術検定について、建設業法にもとづき行われ、第一次検定の合格者は「1級造園施工管理技士補」、第二次検定の合格者は「1級造園施工管理技士」の国家資格を取得できると説明しています。同センターは、国土交通大臣の指定試験機関です。"
  },
  {
    "h": "工事を管理する知識と能力が対象です",
    "b": "第一次検定の科目は、土木工学等・施工管理法・法規です。施工計画の作成方法、工程管理、品質管理、安全管理などの知識が問われ、解答はマークシート方式です。"
  },
  {
    "h": "会社の建設業許可にも関わる資格です",
    "b": "国土交通省は、造園工事業を、施工技術の総合性などを考慮した「指定建設業」7業種の一つとしています。造園工事業で特定建設業の許可を受けるには、営業所に国家資格者などを専任で置く必要があります。"
  }
];

const examRows = [
  [
    "1級 第一次検定",
    "年度末時点で19歳以上",
    "17,200円",
    "9月6日"
  ],
  [
    "1級 第二次検定",
    "1級第一次検定の合格後、実務経験5年以上（特定実務経験1年以上を含む場合は3年以上、監理技術者補佐の経験は1年以上）。2級第二次検定の合格後の経験で受検する区分もあり",
    "17,200円",
    "12月6日"
  ],
  [
    "2級 第一次検定",
    "年度末時点で17歳以上",
    "8,600円",
    "前期 6月7日／後期 11月15日"
  ],
  [
    "2級 第二次検定",
    "2級第一次検定の合格後、実務経験3年以上。または1級第一次検定の合格後、実務経験1年以上",
    "8,600円",
    "11月15日"
  ]
];

const resultRows = [
  [
    "1級 第一次検定（令和8年度）",
    "3,299人",
    "1,629人",
    "49.4％"
  ],
  [
    "1級 第二次検定（令和7年度）",
    "1,979人",
    "890人",
    "45.0％"
  ],
  [
    "2級 第一次検定 前期（令和8年度）",
    "1,566人",
    "967人",
    "61.7％"
  ],
  [
    "2級 第二次検定（令和7年度）",
    "2,300人",
    "1,160人",
    "50.4％"
  ]
];

const workRows = [
  [
    "認められる工事（庭園工事）",
    "植栽工・移植工・樹木整姿工・地被工・花壇工、水景工（池・滝・流れ等）、景石工（石組・石積等）、園地造成工（地ごしらえ工）、植栽基盤整備工"
  ],
  [
    "認められる工事（庭園以外の例）",
    "公園工事、緑地工事、住宅団地造園工事、道路緑化（植栽）工事、建築物付属園地造園工事、屋上（壁面）緑化工事"
  ],
  [
    "認められない工事（外構工事）",
    "ビル・マンション・個人住宅等の擁壁・フェンス・門扉・駐車場等の構造物が中心の工事"
  ],
  [
    "認められない業務",
    "保守・維持・メンテナンス等の業務、設計のみの業務、現場事務・営業、単純な労務作業など"
  ]
];

const askItems: Item[] = [
  {
    "h": "請負代金が500万円以上になるかを確認します",
    "b": "国土交通省によると、建築一式工事以外の工事では、1件の請負代金が500万円（税込）未満の「軽微な建設工事」のみを請け負う場合は、必ずしも建設業の許可を受けなくてもよいとされています。500万円以上の庭の工事を頼む場合は、許可の業種と番号を確認します。"
  },
  {
    "h": "工事を管理する担当者の名前と資格を聞きます",
    "b": "契約の窓口になる営業担当者と、現場の工程や安全を管理する担当者は別の場合があります。見積もりの段階で、現場を管理する人の資格と、工事中の連絡先を確認します。"
  },
  {
    "h": "庭と外構のどちらが中心かを伝えます",
    "b": "植栽や石組が中心の工事と、塀・フェンス・駐車場が中心の工事では、必要な経験が異なります。工事の内容を分けて伝えると、自社で行う範囲と下請けに出す範囲の説明を受けやすくなります。"
  }
];

const faqs: Faq[] = [
  {
    "q": "造園施工管理技士と造園技能士は、何が違いますか。",
    "a": "造園施工管理技士は、工事の計画・工程・品質・安全を管理する能力を対象とする技術検定の資格です。造園技能士は、竹垣や植栽、剪定などの作業をする技能を対象とする技能検定の資格です。大きな工事の管理には前者、手作業の仕上がりには後者が参考になります。"
  },
  {
    "q": "1級と2級の違いは何ですか。",
    "a": "第一次検定の受検資格は1級が19歳以上、2級が17歳以上で、第二次検定に必要な実務経験も異なります。1級第一次検定の検定基準には、監理技術者補佐として施工の管理を行うための知識と応用能力が含まれています。"
  },
  {
    "q": "未経験でも受検できますか。",
    "a": "第一次検定は年齢だけが条件のため、実務経験がなくても受検できます。合格すると技士補と称することができます。第二次検定には実務経験が必要で、2級の場合は、2級第一次検定の合格後3年以上、または1級第一次検定の合格後1年以上の経験が条件です。"
  },
  {
    "q": "庭の工事は、造園施工管理技士がいる業者に頼む必要がありますか。",
    "a": "個人の庭の手入れを頼むときに、依頼者が資格者のいる業者を選ぶ義務はありません。国土交通省によると、建築一式工事以外で、請負代金が1件500万円（税込）以上の工事を請け負うには、建設業の許可が必要です。規模の大きい工事では、許可の有無と、工事を管理する担当者の資格を確認します。"
  }
];

const sources: Source[] = [
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "1級造園施工管理技術検定",
    "url": "https://www.jctc.jp/exam/zouen-1/"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "2級造園施工管理技術検定",
    "url": "https://www.jctc.jp/exam/zouen-2/"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "令和8年度 1級造園施工管理技術検定 受検の手引（PDF）",
    "url": "https://www.jctc.jp/kentei/themes/tebiki_1z01_08_new.pdf"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "1級第二次検定 新受検資格（PDF）",
    "url": "https://www.jctc.jp/kentei/themes/tebiki_1z03_08_new_qual.pdf"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "2級第二次検定 新受検資格（PDF）",
    "url": "https://www.jctc.jp/kentei/themes/tebiki_2z04_08_new_qual.pdf"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "令和8年度 1級「第一次検定」の合格者の発表について（PDF）",
    "url": "https://www.jctc.jp/kentei/info/datasheets20261008.pdf"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "令和7年度 1級「第二次検定」の合格者の発表について（PDF）",
    "url": "https://www.jctc.jp/kentei/info/datasheets20260304_1.pdf"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "令和8年度 2級「第一次検定（前期）」の合格者の発表について（PDF）",
    "url": "https://www.jctc.jp/kentei/info/datasheets20260707.pdf"
  },
  {
    "org": "一般財団法人 全国建設研修センター",
    "title": "令和7年度 2級「第二次検定」の合格者の発表について（PDF）",
    "url": "https://www.jctc.jp/kentei/info/datasheets20260304_2.pdf"
  },
  {
    "org": "国土交通省",
    "title": "建設業の許可とは",
    "url": "https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html"
  },
  {
    "org": "国土交通省",
    "title": "許可の要件",
    "url": "https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000082.html"
  }
];

export default function ZouenSekouKanriPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "造園施工管理技士とは" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        造園施工管理技士とは、造園工事の施工計画、工程、品質、安全を管理する技術者の国家資格です。建設業法にもとづく技術検定で、第一次検定に合格すると「技士補」、第二次検定に合格すると「技士」と称することができます。
        第一次検定は、1級が19歳以上、2級が17歳以上であれば受検できます（年度末時点の年齢）。第二次検定は、第一次検定などに合格した後の実務経験が必要です。
        直近の合格率は、1級第一次検定が49.4％（令和8年度）、1級第二次検定が45.0％（令和7年度）でした。
        本ページでは、受検資格、合格率、対象になる工事、庭の工事を頼むときの見方を整理します。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="sk-what" title="造園施工管理技士とは">
        <Cards items={whatItems} />
      </Section>

      <Section id="sk-exam" title="1級・2級の受検資格と手数料">
        <P>
          受検資格は令和6年度から変わり、第一次検定は年齢だけが条件になりました。第二次検定は、第一次検定などに合格した後の実務経験が条件です。
        </P>
        <DataTable head={["検定", "受検資格（令和8年度・新受検資格）", "受検手数料", "令和8年度の試験日"]} rows={examRows} min={720} />
        <After>
          特定実務経験とは、請負金額4,500万円（税込）以上の建設工事で、監理技術者資格者証を有する監理技術者・主任技術者の指導のもとで行った施工管理の経験、または自ら監理技術者・主任技術者として行った経験です。インターネット申込の場合は、別に事務手続手数料250円（税込）がかかります。第二次検定は、令和10年度までの経過措置として、学歴などで年数が決まる旧受検資格でも受検できます。
        </After>
      </Section>

      <Section id="sk-result" title="合格率と合格者の勤務先">
        <DataTable head={["検定", "受検者数", "合格者数", "合格率"]} rows={resultRows} />
        <After>
          全国建設研修センターの公表資料をもとに整理しました。令和7年度の2級第二次検定の合格者の勤務先は、都道府県知事の許可を受けた造園工事業が50.1％、国土交通大臣の許可を受けた造園工事業が12.8％で、合わせて6割を超えています。
        </After>
      </Section>

      <Section id="sk-work" title="対象になる工事と、ならない工事">
        <P>
          受検の手引は、造園施工管理の実務経験として認められる工事と、認められない工事を分けて示しています。この区分から、資格が示す経験の範囲が分かります。
        </P>
        <DataTable head={["区分", "手引に示された内容"]} rows={workRows} min={520} />
        <After>
          個人の庭では、植栽や石組、池などをつくる庭園工事が対象です。フェンスや駐車場が中心の外構工事と、維持・メンテナンスの業務は、実務経験として認められていません。毎年の剪定を頼む場合は、施工管理の資格よりも、作業の技能を示す
          <L href="/guide/zouen-ginoushi/">造園技能士</L>
          の等級が参考になります。
        </After>
      </Section>

      <Section id="sk-ask" title="庭の工事を頼むときの見方">
        <Cards items={askItems} alt />
        <After>
          庭の設計から依頼する場合の流れは
          <L href="/service/garden-design/">庭のデザインを依頼するには</L>
          、許可と資格の見分け方は
          <L href="/area/chiba/">資格と許可の確認方法</L>
          で解説しています。
        </After>
      </Section>

      <Section id="sk-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="sk-sources" title="本ページで参照した資料">
        <SourceList sources={sources} checked={UPDATED_LABEL} />
      </Section>

      <Related
        links={[
  {
    "href": "/guide/zouen-ginoushi/",
    "label": "造園技能士とは"
  },
  {
    "href": "/guide/zouen-kouji-gyou/",
    "label": "造園工事業とは"
  },
  {
    "href": "/guide/tree-doctor/",
    "label": "樹木医に相談する場面"
  },
  {
    "href": "/service/garden-design/",
    "label": "庭のデザインを依頼するには"
  },
  {
    "href": "/area/chiba/",
    "label": "資格と許可の確認方法"
  },
  {
    "href": "/guide/mansion-planting/",
    "label": "マンションの植栽管理"
  },
  {
    "href": "/cost/price/",
    "label": "造園・庭の手入れの費用"
  }
]}
      />

      <Cta
        text="規模の大きい庭の工事では、会社の許可と、工事を管理する担当者の資格を確認したうえで、複数の業者から見積もりを取ることをおすすめします。"
        updatedLabel={UPDATED_LABEL}
      />
    </article>
  );
}
