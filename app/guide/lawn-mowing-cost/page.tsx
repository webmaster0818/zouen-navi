import type { Metadata } from "next";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  After, articleJsonLd, Bullets, Cards, Cta, DataTable, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Toc,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/lawn-mowing-cost/";
const UPDATED_LABEL = "2027年1月1日";
const CHECKED = "2026年12月13日";
const UPDATED_ISO = "2027-01-01";
const TITLE = "芝刈りを業者に頼む料金｜20㎡で3,660円〜16,500円、面積別の計算と年間の費用";
const DESC =
  "芝刈りを業者に頼む料金を、ダスキン（20㎡以内 16,500円・追加1㎡440円・2026年12月13日確認）とお庭110番（183円〜/㎡・2027年1月1日確認）の公式表示（税込）で比べました。10〜50㎡の計算額、刈る回数と年間の費用、草刈りや年間管理との違いを整理します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "芝刈りの料金を公式の表示で面積別に比べ、年間の費用と依頼前の確認点を整理しています。",
  },
};

const toc = [
  {
    "id": "lm-price",
    "label": "公式の表示で比べた芝刈りの料金"
  },
  {
    "id": "lm-year",
    "label": "刈る回数と年間の費用"
  },
  {
    "id": "lm-diff",
    "label": "芝刈り・草刈り・年間管理の違い"
  },
  {
    "id": "lm-tell",
    "label": "依頼の前に伝えること"
  },
  {
    "id": "lm-faq",
    "label": "よくある質問"
  },
  {
    "id": "lm-sources",
    "label": "本ページで参照した資料"
  }
];

const areaRows = [
  [
    "10㎡",
    "16,500円",
    "1,830円〜"
  ],
  [
    "20㎡",
    "16,500円",
    "3,660円〜"
  ],
  [
    "30㎡",
    "20,900円",
    "5,490円〜"
  ],
  [
    "50㎡",
    "29,700円",
    "9,150円〜"
  ]
];

const yearRows = [
  [
    "6月〜9月に月1回",
    "16,500円×4回",
    "66,000円"
  ],
  [
    "4月〜9月に月1回",
    "16,500円×6回",
    "99,000円"
  ],
  [
    "4月〜9月に月2回",
    "16,500円×12回",
    "198,000円"
  ]
];

const diffItems: Item[] = [
  {
    "h": "芝刈りは、芝を残して高さをそろえる作業です",
    "b": "ダスキンは、生長期にこまめに芝を刈り込むことで分枝が増え、密度の高い芝生になると説明しています。刈った後も芝を育てることが目的のため、草を取り除く作業とは分けて依頼します。"
  },
  {
    "h": "草刈りは、雑草を刈り取る作業です",
    "b": "くらしのマーケットの「草刈り（草刈り機）」は、草刈り機での草刈りと除草剤散布を共通の作業内容としています。芝生を残したい場合は作業の内容が合わないことがあるため、芝生の場所であることを予約の前に伝えます。相場の表示は50平米で¥8,000〜¥15,000です。"
  },
  {
    "h": "年間管理は、雑草・肥料・害虫への対応が中心です",
    "b": "ダスキンの芝生の年間お手入れサービスは、1回6,600円〜（税込）で、雑草対策・施肥・害虫防除を年7回（寒冷地は年6回）行います。対象は日本芝（主にコウライシバ、ヒメコウライシバ、ノシバ）に限られ、芝刈りは別途見積もりです。"
  },
  {
    "h": "エアレーションは、土に穴を開けて通気性を良くする作業です",
    "b": "お庭110番は芝刈りのサービスの一つにエアレーション施工を挙げていますが、金額は表示していません（2027年1月1日確認）。くらしのマーケットの相場は20平米までが¥8,000〜¥12,000、50平米までが¥23,000〜¥30,000です。芝刈りとは別の作業として見積もりを取ります。"
  }
];

const tellItems = [
  "芝生の面積（㎡）と形。縦と横の長さを測り、通路や花壇を除いた広さを伝えます。",
  "芝の種類（分かる範囲で）と、現在の草丈。最後に刈った時期も伝えます。",
  "雑草の混ざり具合。芝刈りだけでよいか、除草も必要かを分けて相談します。",
  "刈った芝の処分を任せるか、自治体のごみに出すか。処分の費用が別になる業者があります。",
  "1回だけの依頼か、定期的な依頼か。定期の場合は、回数と時期、1回あたりの料金を確認します。",
  "作業車を止める場所の有無。ダスキンは、駐車できない場合の駐車料金を利用者の負担としています。"
];

const faqs: Faq[] = [
  {
    "q": "芝刈りを業者に頼むと、1回いくらかかりますか。",
    "a": "公式の表示では、ダスキンが20㎡以内で16,500円（税込・2026年12月13日確認）、お庭110番が183円〜/㎡（税込・2027年1月1日確認）です。お庭110番の単価で20㎡を計算すると3,660円からになります。お庭110番の金額は下限で、芝生の状況や処分の有無で総額は変わります。"
  },
  {
    "q": "芝刈りは何回頼めばよいですか。",
    "a": "ダスキンは、刈り込みの目安を春は月1〜2回、夏は週1回、秋は月2〜3回としています。すべてを業者に頼む必要はなく、自分で刈る回と業者に頼む回を分けると費用を抑えられます。地域や芝の種類によって目安は異なります。"
  },
  {
    "q": "芝生の年間お手入れサービスに、芝刈りは含まれますか。",
    "a": "ダスキンの芝生の年間お手入れサービスは、雑草対策・施肥・害虫防除を年7回（寒冷地は年6回）行う内容で、芝刈りや目土入れは別途見積もりとされています。年間契約を検討する場合は、芝刈りが含まれるかを確認してください。"
  },
  {
    "q": "伸びすぎた芝でも刈ってもらえますか。",
    "a": "ダスキンは、芝生の状況によって見積もりとしています。草丈や雑草の混ざり方によって作業の内容が変わるため、写真を用意して現在の状態を伝えると相談が円滑になります。"
  }
];

const sources: Source[] = [
  {
    "org": "ダスキン トータルグリーン",
    "title": "芝刈り",
    "url": "https://www.duskin.jp/totalgreen/shibafu/tg000170/"
  },
  {
    "org": "ダスキン トータルグリーン",
    "title": "芝生の年間お手入れサービス",
    "url": "https://www.duskin.jp/totalgreen/shibafu/tg000180/"
  },
  {
    "org": "お庭110番（草刈り110番）",
    "title": "草刈り、剪定、伐採、芝刈りなどのお庭のお手入れに関するサービスの料金表",
    "url": "https://www.kusakari-a.com/price/",
    "checked": "2027年1月1日"
  },
  {
    "org": "お庭110番（草刈り110番）",
    "title": "芝刈り、芝張り、エアレーションなどのサービスに対応",
    "url": "https://www.kusakari-a.com/service-shibakari/",
    "checked": "2027年1月1日"
  },
  {
    "org": "くらしのマーケット",
    "title": "草刈り（草刈り機）を料金と口コミで比較！おすすめ事業者ランキング",
    "url": "https://curama.jp/mechanical-mowing/"
  },
  {
    "org": "くらしのマーケット",
    "title": "芝生エアレーションを料金と口コミで比較！おすすめ事業者ランキング",
    "url": "https://curama.jp/lawn-aeration/"
  }
];

export default function LawnMowingCostPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });
  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "芝刈りを業者に頼む料金" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        芝刈りを業者に頼む料金は、公式の表示（税込）で、ダスキンが「20㎡以内 16,500円、追加1㎡あたり440円」（2026年12月13日確認）、お庭110番が「芝刈り 183円〜/㎡」（2027年1月1日確認）です。
        20㎡で計算すると、お庭110番が3,660円から、ダスキンが16,500円です。
        50㎡では、お庭110番が9,150円から、ダスキンが29,700円になります。お庭110番の金額は下限で、枝葉や根の処分費用は別途見積もりです。
        本ページでは、面積別の料金、年間の費用の考え方、草刈りや年間管理との違い、依頼の前に伝えることを整理します。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="lm-price" title="公式の表示で比べた芝刈りの料金">
        <P>
          芝刈りの料金を公開している2社の公式ページを開き、面積別に計算しました。ダスキンは20㎡以内が一律で、超えた分に1㎡あたりの料金を加える方式、お庭110番は1㎡あたりの単価に面積をかける方式です。
        </P>
        <DataTable head={["面積", "ダスキン（20㎡以内 16,500円／追加1㎡ 440円）", "お庭110番（183円〜/㎡）"]} rows={areaRows} />
        <After>
          いずれも税込で、当サイトの計算です。ダスキンは芝生の状況によって見積もりとしており、お庭110番の金額は下限の表示のため、実際の金額は見積もりで確認します（ダスキンは2026年12月13日、お庭110番は2027年1月1日確認）。
        </After>
        <Note>
          お庭110番の芝刈りの単価は、芝刈りのサービスページの「183円〜/㎡（税込）」を使用しました。料金ページの一覧では、同じ183円〜の単位が「本」と表示されています。サービスページには、発生した枝葉や根の処分費用は別途見積もりとの記載があります。見積もりの際に、適用される単価と処分の費用を確認してください。
        </Note>
      </Section>

      <Section id="lm-year" title="刈る回数と年間の費用">
        <P>
          ダスキンは、刈り込みの時期の目安を、春は月1〜2回、夏は週1回、秋は月2〜3回としています（地域や季節により異なる旨の注記があります）。この回数をすべて業者に頼むと費用が大きくなるため、依頼する回数を決めてから比べます。
        </P>
        <DataTable head={["依頼のしかた", "計算", "年間の費用（20㎡以内・税込）"]} rows={yearRows} />
        <After>
          ダスキンの1回の標準料金をもとに、当サイトで計算しました。ふだんは自分で刈り、伸びすぎた時期や不在の時期だけ業者に頼む方法もあります。自分で刈る場合の高さと間隔は
          <L href="/guide/lawn-care/">芝生の手入れガイド</L>
          で解説しています。
        </After>
      </Section>

      <Section id="lm-diff" title="芝刈り・草刈り・年間管理の違い">
        <Cards items={diffItems} />
        <After>
          草刈り機での草刈りと、手作業の草むしりの料金は
          <L href="/guide/weeding-cost/">草むしりを便利屋・業者に頼む料金</L>
          、傷んだ芝を張り替える費用は
          <L href="/guide/sodding-cost/">芝張りの費用</L>
          、手入れの少ない人工芝に替える費用は
          <L href="/guide/artificial-turf-cost/">人工芝の施工を業者に頼む費用</L>
          で解説しています。
        </After>
      </Section>

      <Section id="lm-tell" title="依頼の前に伝えること">
        <Bullets items={tellItems} />
      </Section>

      <Section id="lm-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="lm-sources" title="本ページで参照した資料">
        <SourceList sources={sources} checked={CHECKED} />
      </Section>

      <Related
        links={[
  {
    "href": "/guide/lawn-care/",
    "label": "芝生の手入れガイド"
  },
  {
    "href": "/guide/sodding-cost/",
    "label": "芝張りの費用"
  },
  {
    "href": "/guide/artificial-turf-cost/",
    "label": "人工芝の施工を業者に頼む費用"
  },
  {
    "href": "/guide/weeding-cost/",
    "label": "草むしりを業者に頼む料金"
  },
  {
    "href": "/guide/grass-cutting/",
    "label": "庭・空き地の草刈り"
  },
  {
    "href": "/company/oniwa-110/",
    "label": "お庭110番の運営会社と依頼前の注意点"
  }
]}
      />

      <Cta
        text="芝刈りの料金は、面積・芝の状態・処分の有無で変わります。面積を測り、依頼する回数を決めてから、複数の業者の見積もりを比べることをおすすめします。"
        updatedLabel="2026年12月13日（お庭110番の料金は2027年1月1日）"
      />
    </article>
  );
}
