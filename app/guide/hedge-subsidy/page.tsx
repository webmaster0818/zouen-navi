import type { Metadata } from "next";
import Link from "next/link";
import { OG_IMAGES } from "@/app/lib/og";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  Bullets, Cards, Cta, FaqList, GuideHeader, L, Note, P, Related, Section, SourceList, Toc, articleJsonLd,
  type Faq, type Item, type Source,
} from "@/app/components/GuideParts";

const PAGE_URL = "https://zouen-navi.com/guide/hedge-subsidy/";
const UPDATED_LABEL = "2026年12月17日";
const UPDATED_ISO = "2026-12-17";
const TITLE = "政令市・中核市の生垣・緑化助成の一覧｜金額・条件・申請の順番（2026年11月1日確認）";
const DESC =
  "政令市10市と中核市6市の生垣・庭木の植栽の助成、23市の保存樹の助成を、各市・外郭団体の公式ページで2026年11月1日・3日・4日・6日・9日に確認した内容で一覧にしました。助成額、延長や高さの条件、申請先、着工前の申請などの共通の注意点を整理します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: OG_IMAGES,
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: "政令市・中核市の生垣・緑化・保存樹の助成を、公式ページで確認した金額と条件で一覧にしています。",
  },
};

const toc = [
  { id: "hs-list", label: "生垣・植栽の助成（政令市10市）" },
  { id: "hs-core", label: "生垣・植栽の助成（中核市6市）" },
  { id: "hs-tree", label: "保存樹の助成（23市）" },
  { id: "hs-common", label: "どの市でも共通する注意点" },
  { id: "hs-request", label: "助成を使うときの業者への伝え方" },
  { id: "hs-hold", label: "今回確認できなかった市" },
  { id: "hs-faq", label: "よくある質問" },
  { id: "hs-sources", label: "本ページで参照した公式ページ" },
];

type Row = { city: string; href: string; name: string; amount: string; cond: string; where: string };

const hedgeRows: Row[] = [
  { city: "仙台市", href: "/area/sendai/ikegaki-josei/", name: "生垣づくり助成事業", amount: "見積額の1/2と本数×2,500円の少ないほう（上限15万円）。塀撤去は1m²当たり4,000円限度（上限15万円）", cond: "市街化区域・道路から見える奥行き10m以内。延長5m以上、樹高0.6m以上、1m当たり2本以上", where: "各区役所街並み形成課" },
  { city: "さいたま市", href: "/area/saitama/ikegaki-josei/", name: "みどりの街並みづくり助成（生け垣緑化）", amount: "延長×2万円＋塀撤去×1万円と経費の1/2の低いほう（生け垣上限20万円・塀撤去上限10万円）", cond: "市街化区域と駅から半径500m。総延長2m以上、高さ60cm以上3m未満、1mに2本以上", where: "さいたま市公園緑地協会" },
  { city: "横浜市", href: "/area/yokohama/ikegaki-josei/", name: "生垣設置事業（助成）", amount: "1m当たり6,000円上限（未満は実費）、限度額70,000円", cond: "居住する戸建住宅。道路に面した長さ3m以上、樹高90cm以上、1m当たり3本程度。5年間の協定", where: "横浜市緑の協会" },
  { city: "川崎市", href: "/area/kawasaki/ikegaki-josei/", name: "生垣づくり助成", amount: "新設経費・塀撤去費それぞれの1/2（1m当たり5,000円以内、延長100mまで）", cond: "公道に面する場所。延長5m以上、樹高80cm以上、1m当たり3本以上が基本", where: "川崎市公園緑地協会" },
  { city: "相模原市", href: "/area/sagamihara/ikegaki-josei/", name: "生垣設置奨励金", amount: "1m当たり5,000円。戸建は限度額10万円、共同住宅は30万円", cond: "市街化区域等の住宅。幅4m以上の公道等に面し、延長3m以上、高さおおむね90cm以上", where: "相模原市まち・みどり公社" },
  { city: "新潟市", href: "/area/niigata/ryokuchi-kyotei/", name: "生垣等設置費補助金", amount: "工事費の1/2、上限5万円", cond: "緑地協定の区域・緑化地区に限る。延長3m以上、高さ1.0m以上、1m当たり2本以上", where: "各区役所建設課" },
  { city: "名古屋市", href: "/area/nagoya/ryokka-josei/", name: "みどりの補助金（民有地緑化助成事業）", amount: "生垣のみは工事費の1/2以内かつ1m当たり5千円以内（総額3万円以上500万円以下）", cond: "生垣のみは延長15m以上・接道緑化率60％以上。令和8年度の受付は終了（2026年12月17日確認）", where: "名古屋市緑地維持課" },
  { city: "浜松市", href: "/area/hamamatsu/ikegaki-naegi/", name: "風致地区内住宅生垣用苗木交付制度", amount: "苗木の現物交付（1mにつき3本まで、合計100本まで）", cond: "風致地区内の戸建て住宅。延長が連続して2m以上、1mにつき2本以上", where: "浜松市緑政課" },
  { city: "福岡市", href: "/area/fukuoka/ryokka-josei/", name: "緑化助成事業（福岡市緑のまちづくり協会）", amount: "道路から見える範囲の緑化施工費用の1/2（1m²当たりの限度あり、上限20万円）。ブロック塀の撤去費用は対象外", cond: "市内の戸建住宅。幅員4m以上の公衆用道路から見える新たな緑化（単木・生垣など）で緑化面積5m²以上。受付は4月1日〜2月15日", where: "福岡市緑のまちづくり協会" },
  { city: "熊本市", href: "/area/kumamoto/tsunagari-mori/", name: "つながりの森づくり補助金", amount: "生垣は1m当たり3,500円と見積額の1/2の低いほう（上限7万円、緑化重点地区10万円）。樹木は樹高別に1本5,000〜25,000円（個人住宅上限10万円）", cond: "生垣は樹高1m以上・延長5m以上。個人住宅の樹木は高さ2m以上を3本以上。申請は各年度4月1日〜2月28日", where: "熊本市花とみどり協働課" },
];

const coreRows: Row[] = [
  { city: "岐阜市", href: "/area/gifu/ikegaki-hojo/", name: "生け垣づくり奨励補助金（岐阜市未来のまちづくり財団）", amount: "公道に面した部分は1m当たり2,000円（それ以外1,500円、上限3万円）。公道に面したブロック塀等の取り壊しは1m当たり7,000円（上限7万円）", cond: "住宅用地。施工延長5m以上、おおむね1m以内に2本以上、高さ0.6m以上・幅0.2m以上。同年度内（最終2月末）に完成", where: "岐阜市未来のまちづくり財団 緑化推進事務所" },
  { city: "水戸市", href: "/area/mito/ikegaki-hojo/", name: "生垣設置奨励補助金", amount: "設置費用の1/2（1m当たり5千円・全体15万円が限度）。ブロック塀等の撤去は1/2（1m当たり3千円・全体9万円が限度）", cond: "住宅用地。公共用道路に面し延長5m以上、樹高おおむね1m以上。交付決定通知の後に着工", where: "水戸市公園緑地課 緑化係" },
  { city: "西宮市", href: "/area/nishinomiya/ryokka-josei/", name: "住まいの緑化助成制度", amount: "接道緑化は樹高別に1本450〜15,000円（限度額5万円）。壁面緑化は工事費の1/2（限度額10万円）", cond: "住居専用の敷地。道路・水路から7m以内で外部から眺望できる場所に、高木・中木を合わせて3本以上。着工前（2週間前ぐらいまで）に申請", where: "西宮市花と緑の課" },
  { city: "松山市", href: "/area/matsuyama/ikegaki-shoreikin/", name: "緑のまちづくり奨励金", amount: "生け垣は1m当たり3,000円と実費の低いほう（上限6万円）、ブロック塀等を生け垣に改造する場合は1m当たり6,000円（上限9万円）。庭木は費用の半額（上限2万円）", cond: "道路に接した場所に延長3m以上、購入した高さ45cm以上の木を1m当たり2本以上。設置前に事業指定申請", where: "松山市公園管理課" },
  { city: "倉敷市", href: "/area/kurashiki/ryokka-josei/", name: "民有地緑化補助金", amount: "樹木単価（市の補助基準額と比べて安い方）×植栽本数。花壇設置は上限5万円。合計の限度額10万円", cond: "住宅・事業所で、公衆用道路から6m以内・道路から眺望できる地面に、高さ1.5m以上の樹木3本以上か長さ2m以上の生垣（1mにつき2本以上）。着工前に申請、2月末日までに完了", where: "倉敷市公園緑地課" },
  { city: "高松市", href: "/area/takamatsu/ikegaki-josei/", name: "緑化事業助成制度（生垣設置事業）", amount: "植栽工事費の2/3、延長×5,000円（塀の取り壊しは1m当たり2,500円加算）、15万円のいずれか少ない額", cond: "居住誘導区域・都市機能誘導区域の個人所有の住宅（ブロック塀等を撤去する場合は市内全域）。公衆用道路に面して2m以上、高さ50cm以上の常緑樹を1m当たり2本以上", where: "高松市公園緑地課" },
];

const treeRows: Row[] = [
  { city: "大阪市", href: "/area/osaka/hozonju-josei/", name: "保存樹・保存樹林等の助成", amount: "剪定費・病虫害防除費などの1/2以内、10万円限度", cond: "市が指定した保存樹・保存樹林のみ。毎年4月頃に所有者へ個別のお知らせ", where: "大阪市緑化課" },
  { city: "静岡市", href: "/area/shizuoka/hozonju-hojo/", name: "保存樹木等の補助金", amount: "保存行為の経費の1/2以内、一行為あたり30万円上限", cond: "静岡市みどり条例で指定した保存樹木等。原則年1回まで", where: "静岡市緑地政策課" },
  { city: "広島市", href: "/area/hiroshima/hozonju-hojo/", name: "美しい樹木・樹林保存事業補助金", amount: "枯損防止に要する経費の1/2（保存樹1本10万円、保存樹林1か所30万円が限度）", cond: "市が指定した保存樹・保存樹林で、樹勢回復の措置が必要なもの。着手の14日前までに申請", where: "広島市緑政課 花と緑の施策係" },
  { city: "北九州市", href: "/area/kitakyushu/hozonju-josei/", name: "保存樹（保存樹林）助成金", amount: "保存樹1本1年につき5,000円、保存樹林1集団1年につき20,000円", cond: "市が指定した保存樹・保存樹林。年度ごとに交付申請書と実績報告書を提出", where: "各区役所まちづくり整備課" },
  { city: "横浜市", href: "/area/yokohama/meiboku-koboku/", name: "名木古木保存事業の助成", amount: "診断1/2（上限4万円）、治療1/2（上限30万円）、管理（剪定など）1/2（上限20万円）", cond: "市が指定した名木古木（樹齢おおむね100年以上など）。交付申請は毎年度12月末まで", where: "横浜市環境活動事業課" },
  { city: "名古屋市", href: "/area/nagoya/hozonju/", name: "保存樹等維持管理助成制度", amount: "剪定と運搬・処理の経費の1/2（1本30万円上限）。別に報奨金1本年額3,000円", cond: "市が指定した保存樹等。着手前に申請、前3年度以内に樹木医の樹勢診断", where: "名古屋市緑地維持課" },
  { city: "福岡市", href: "/area/fukuoka/hozonju/", name: "保存樹の剪定・治療の補助", amount: "剪定費・治療費それぞれ1/2（1本30万円上限）。樹木医の診断費は市が全額負担", cond: "剪定費は幹周2.0m以上の保存樹、前回交付後5年以上。剪定前に申請", where: "福岡市みどり推進課" },
  { city: "熊本市", href: "/area/kumamoto/hozonju/", name: "保存樹木等の助成", amount: "越境枝の剪定・養生行為は原則1/2（30万円まで）。害虫駆除・枯枝撤去も対象", cond: "市が指定した保存樹木・保存樹林。予算の範囲内", where: "熊本市" },
  { city: "千葉市", href: "/area/chiba/hozon-jumoku/", name: "保存樹木・保存樹林の奨励金", amount: "保存樹木1本当り年額3,000円、保存樹林1㎡当り年額10円", cond: "市が指定した保存樹木（幹周1.2m以上又は高さ12m以上）。管理は所有者", where: "千葉市緑政課" },
  { city: "富山市", href: "/area/toyama/hozon-jumoku/", name: "保存樹木・樹林の補助金", amount: "樹木1本につき年2,000円、樹林1㎡につき年10円（10月1日基準で年1回）", cond: "市が指定した保存樹木（高さ10m以上・幹周1m以上）・保存樹林（500㎡以上）。賠償責任保険・助言の支援あり", where: "富山市公園緑地課 緑化推進係" },
  { city: "船橋市", href: "/area/funabashi/shitei-jumoku/", name: "指定樹木等の助成", amount: "指定樹木 年5,000円/本、指定生垣 年100円/m（市街化区域）", cond: "市が指定した樹木・樹林・生垣（延長30m以上）。保存樹木等の伐採は事前に届出", where: "船橋市公園緑地課" },
  { city: "京都市", href: "/area/kyoto/hozonju/", name: "指定保存樹等助成事業", amount: "樹勢回復・危険防止等の維持管理の費用の1/2（30万円限度）", cond: "市が条例に基づき指定した保存樹等。同一年度に1件につき1回", where: "京都市建設局みどり政策推進室" },
  { city: "神戸市", href: "/area/kobe/shimin-no-ki/", name: "市民の木・市民の森の助成", amount: "管理運営助成金 市民の木1本ごとに2万円。剪定・治療等の特別助成金は経費の95％（上限200万円）", cond: "市が指定した市民の木・市民の森。傷み・枯れ等は市長に届出", where: "神戸市建設局公園部魅力創造課" },
  { city: "岡山市", href: "/area/okayama/hozonju/", name: "保存樹・保存樹林への支援", amount: "樹勢の衰えがみられる場合の樹木医の派遣や治療費用の助成（金額の記載なし）", cond: "市が指定した保存樹・保存樹林。剪定等の通常の管理は所有者の負担", where: "岡山市庭園都市推進課 公園緑地係" },
  { city: "長野市", href: "/area/nagano/hozon-jumoku/", name: "保存樹木等管理補助金・樹木医診断・大規模剪定補助金", amount: "管理 1本4,000円・2本以上6,000円（年額）。診断 3分の2以内（4万円まで）、大規模剪定 2分の1以内（25万円まで）", cond: "市が指定した保存樹木・保存樹林。診断・剪定は道路等に倒木・落枝の恐れがあるもの", where: "長野市公園緑地課 企画・緑育担当" },
  { city: "相模原市", href: "/area/sagamihara/hozon-jumoku/", name: "保存樹木・保存樹林", amount: "保存樹木は樹木治療費・高木剪定費の1/2（上限20万円）。保存樹林は高木剪定費・樹木伐採費の1/2（上限30万円）", cond: "市が指定した保存樹木・保存樹林", where: "相模原市水みどり環境課" },
  { city: "川崎市", href: "/area/kawasaki/hozon-jumoku/", name: "保存樹木等の奨励金・まちの樹の診断・治療助成", amount: "保存樹木 年2,400円、保存樹林・保存生垣 年12,000円。まちの樹の治療は経費の1/2以内（10万円限度）", cond: "市と管理協定を締結した所有者。まちの樹の診断・治療は「まちの樹50選」の指定樹木", where: "川崎市みどりの協働推進課・川崎市公園緑地協会" },
  { city: "水戸市", href: "/area/mito/hozonju/", name: "保存樹・保存樹林地・保存生垣の奨励金", amount: "保存樹 1本につき年額3,000円、保存樹林地 10㎡につき年額75円、保存生垣 1㎡につき年額75円。保全・樹勢回復の措置の助成（金額の記載なし）", cond: "市が指定した保存樹等。毎年現況届を提出", where: "水戸市公園緑地課" },
  { city: "金沢市", href: "/area/kanazawa/hozonju/", name: "保存樹・景観樹の補助", amount: "管理奨励金 1本年間10,000円。緊急的な枝打ち等 補助率70％（限度額50万円・原則年1回）、手術等 補助率70％（限度額100万円）", cond: "市が指定した保存樹・景観樹等。枝打ちは管理上危険を伴うか隣接する民家等に悪影響を及ぼしている場合", where: "金沢市緑と花の課" },
  { city: "新潟市", href: "/area/niigata/hozonju/", name: "保存樹等の松くい虫防除補助金", amount: "補助対象経費の1/2以内。上限は防除方法により異なり、保存樹林は1件10万円が限度", cond: "保存樹・保存樹林のうち松。防除実施前に申請", where: "新潟市各区役所建設課" },
  { city: "さいたま市", href: "/area/saitama/hozon-jumoku/", name: "保存樹木の指定制度（奨励金）", amount: "年額 幹回り1.5m以上3m未満 5,000円/本、3m以上 10,000円/本（はん登性・希少価値等は5,000円/本）", cond: "公園緑地協会が所有者の同意を得て指定した樹高10m以上等の樹木。指定は10年（2026年11月10日確認）", where: "さいたま市公園緑地協会 総務部事業課" },
  { city: "浜松市", href: "/area/hamamatsu/hozonju/", name: "巨樹・古木の健康診断事業・元気回復事業", amount: "樹木医の簡易診断は自己負担0円。治療・精密診断の費用の1/2（上限30万円）", cond: "保存樹・景観重要樹木。令和8年度の受付は7月17日〜8月17日で終了（2026年11月10日確認）", where: "浜松市緑化推進本部事務局（緑政課内）" },
  { city: "鹿児島市", href: "/area/kagoshima/hozonju/", name: "保存樹・保存樹林への支援", amount: "樹木医の定期診断・樹勢回復措置は全額市の負担。奨励金の交付（金額の記載なし）", cond: "所有者の申請で指定された保存樹・保存樹林。剪定等の日常管理は所有者の負担（2026年11月10日確認）", where: "鹿児島市環境保全課" },
];

const commonItems: Item[] = [
  { h: "工事の前に申請し、決定を受けてから着工する", b: "今回確認した生垣・植栽の助成のうち、お金を助成する15市の制度はいずれも、工事の前の申請や確認を求めています。業者と着工日を決めるのは、交付決定や承認の通知を受けた後です。" },
  { h: "見積書は申請書類の一つ", b: "多くの市で、業者の見積書（写し）が申請時の添付書類になっています。延長・本数・苗の高さが読み取れ、対象外の工事（フェンスなど）が分かれている見積書が求められます。" },
  { h: "年度と予算に限りがある", b: "多くの制度が「申請した年度内に完了」「予算がなくなり次第終了」としています。年明けからの申請では、工事の期限に余裕がないことがあります。" },
  { h: "植えた後の管理が条件になる", b: "横浜（5年間の緑の街づくり協定）、さいたま・相模原・高松（5年間の管理）、新潟・熊本（5年以上）、福岡（5年以内に枯れた場合は植え替え）など、設置後の管理を条件にする市があります。" },
  { h: "道路に面した場所が中心", b: "生垣の助成は、道路から見える場所に設ける生垣を対象にしているものがほとんどです。隣家との境界は対象外とする市（仙台など）と、対象に含む市（浜松）があり、岐阜は公道に面していない部分も1m当たりの額を下げて対象にしています。" },
];

const requestItems = [
  "最初の問い合わせで、助成を申請する予定であることと、着工は決定の後になることを伝える",
  "見積書に、生垣の延長（m）、植える本数、苗の高さを書いてもらう",
  "塀の撤去、生垣の植栽、フェンスなど助成の対象外の工事を、項目ごとに分けてもらう",
  "申請に必要な図面（計画図・平面図）を作ってもらえるか、費用に含まれるかを確認する",
  "着工前・施工中・完了後の写真を誰が撮るかを決める",
  "領収書の内訳を見積書の区分と揃えてもらう",
];

const holdItems: Item[] = [
  { h: "札幌市", b: "「さっぽろ都心みどりのまちづくり助成制度」は、札幌都心部で法人事業者が行う民有地緑化を対象としており、個人宅の生垣は対象として記載されていません。" },
  { h: "京都市（生垣）", b: "市のページに、民有地緑化支援事業は令和2年度をもって終了したと記載されています。保存樹の助成は上の「保存樹の助成」に掲載しています。" },
  { h: "堺市", b: "緑化樹配付は、地域の方々が協同で行う緑化活動（団体）を対象としており、令和8年度の申込み受付は終了したと記載されています。" },
  { h: "神戸市（生垣）", b: "市のページ「まちの花壇や緑化への助成制度」に掲載されている制度（市民の木・市民の森、県民まちなみ緑化事業、森と緑とのふれあい支援事業など）に、個人宅の生垣を対象とする制度の記載は見当たりませんでした。市民の木・市民の森の助成は上の「保存樹の助成」に掲載しています。" },
  { h: "千葉市（生垣）", b: "市のよくある質問では、屋上・壁面緑化の助成は中心市街地の建築物が対象とされています。保存樹木の奨励金は上の「保存樹の助成」に掲載しています。個人宅の生垣の設置を対象とする制度は、今回確認できませんでした。" },
  { h: "岡山市（生垣）", b: "岡山市公園協会の緑化事業のページでは、学校・町内会などの団体向けの支援や記念植樹の配布などが案内されており、個人宅の生垣の設置費を助成する制度は今回確認できませんでした。保存樹への支援は上の「保存樹の助成」に掲載しています。" },
  { h: "広島市（生垣）", b: "民有地緑化推進事業補助金は、敷地面積1,000平方メートル以上の建築物の新築等に伴う緑化が対象です。個人向けには緑のカーテン設置補助金や記念樹の贈呈などが案内されていますが、生垣の設置費を助成する制度は今回確認できませんでした。保存樹の補助は上の一覧に掲載しています。" },
  { h: "北九州市（生垣）", b: "市のページ「市街地の緑化」では、民有地の緑化の施策として緑地協定と保存樹が案内されており、個人宅の生垣の設置費を助成する制度は今回確認できませんでした。保存樹の助成金は上の一覧に掲載しています。" },
  { h: "船橋市（生垣の新設）", b: "市が指定した樹木・樹林・生垣（延長30m以上）への助成は上の「保存樹の助成」に掲載しています。新たに生垣を設置する費用の助成は、現行の公式ページを今回確認できませんでした。" },
  { h: "金沢市", b: "金沢市スポーツ事業団が、住宅を新築した方に記念樹の引換券や、緑化計画策定地区で高木を植える方に新築記念高木植栽助成券（30,000円）を配付しています。新築以外の生垣の設置を対象とする制度は、今回確認できませんでした。" },
  { h: "姫路市", b: "市のページでは、兵庫県の「県民まちなみ緑化事業」（植栽・生垣など）が案内されていますが、令和8年度の募集内容は今回確認できなかったため掲載していません。" },
  { h: "鹿児島市", b: "市のよくある質問では、保存樹に指定されると樹木医の診断や奨励金の交付などを受けられると案内されていますが、奨励金の金額は記載されていません。個人宅の生垣を対象とする制度は今回確認できませんでした。" },
  { h: "宇都宮市・長崎市・奈良市・大分市・長野市", b: "個人宅の生垣の設置を対象とする現行の制度を、今回公式ページで確認できませんでした。長野市の保存樹木の補助金は上の「保存樹の助成」に掲載しています。" },
  { h: "富山市（生垣）", b: "保存樹木・樹林の補助金は上の「保存樹の助成」に掲載しています。個人宅の生垣の設置を対象とする制度は、今回確認できませんでした。" },
];

const faqs: Faq[] = [
  { q: "自分の市が一覧にない場合は、助成がないということですか。", a: "そうとは限りません。本ページは、政令指定都市20市と、造園ナビにエリアページのある中核市について、2026年11月1日・3日・4日・6日・9日に公式ページで内容を確認できた制度のみを掲載しています。ほかの市町村にも、生垣の設置や保存樹の管理を支援する制度がある場合があります。お住まいの自治体の緑化担当の窓口にご確認ください。" },
  { q: "工事が終わってから申請することはできますか。", a: "今回確認した生垣・植栽の助成のうち、お金を助成する制度（政令市9市・中核市6市）はいずれも、工事の前に申請や確認を受けることを求めています。工事後の申請や、すでに設置した生垣は対象外です。浜松市は苗木の交付で、申請から交付まで1か月半程度かかります。" },
  { q: "既存のブロック塀を撤去する費用も助成されますか。", a: "市によって異なります。仙台・さいたま・川崎・新潟・熊本・岐阜・水戸・松山・高松は塀の撤去も対象（または加算）にしています。横浜市緑の協会の助成では、ブロック塀を撤去して生垣を設置する場合は対象外となり、横浜市建築局の別の事業が案内されています。福岡市緑のまちづくり協会の助成でも撤去費用は対象外で、福岡市のブロック塀等除却費補助事業が案内されています。" },
  { q: "金額は毎年変わりますか。", a: "改定される場合があります。本ページの金額は2026年11月1日（保存樹の6市は11月3日、倉敷市・富山市は11月4日、京都・神戸・岡山・長野の保存樹は11月6日、相模原・川崎・水戸・金沢・新潟の保存樹は11月9日）に各市・団体の公式ページで確認したものです。申請前に必ず各窓口で最新の内容をご確認ください。" },
];

const sources: Source[] = [
  { org: "相模原市", title: "保存樹林・保存樹木｜相模原市", url: "https://www.city.sagamihara.kanagawa.jp/kurashi/shisetsu/kouen_kankou/kouen_ryokuchi/1003104.html" },
  { org: "川崎市公園緑地協会", title: "緑地保全事業 - 公益財団法人 川崎市公園緑地協会", url: "https://www.kawasaki-green.or.jp/about/project/green-conservation" },
  { org: "川崎市公園緑地協会", title: "まちの樹診断助成 - 公益財団法人 川崎市公園緑地協会", url: "https://www.kawasaki-green.or.jp/furtherance/diagnosis" },
  { org: "水戸市", title: "水戸市の保存樹制度について - 緑化事業について - 水戸市ホームページ", url: "https://www.city.mito.lg.jp/site/ryokuka/80023.html" },
  { org: "金沢市", title: "金沢市の保存樹／金沢市公式ホームページ いいね金沢", url: "https://www4.city.kanazawa.lg.jp/soshikikarasagasu/midoritohananoka/gyomuannai/3/1/8478.html" },
  { org: "新潟市", title: "保存樹等の松くい虫防除補助金について　新潟市", url: "https://www.city.niigata.lg.jp/kurashi/park/midori-jyosei/hozonjyumatukuijyose.html" },
  { org: "公益財団法人さいたま市公園緑地協会", title: "緑化推進・助成制度", url: "https://www.sgp.or.jp/midori-fuyasou" },
  { org: "浜松市", title: "巨樹・古木の保存への支援", url: "https://www.city.hamamatsu.shizuoka.jp/ryokuka/ryokukasuisinhonbu/kyojukoboku/kyojukoboku.html" },
  { org: "鹿児島市", title: "鹿児島市の保存樹及び保存樹林の制度", url: "https://www.city.kagoshima.lg.jp/kankyo/kankyo/hozen/machizukuri/kankyohozen/shizen/hozonju/hozonju.html" },
  { org: "横浜市", title: "名木古木の助成について", url: "https://www.city.yokohama.lg.jp/kurashi/machizukuri-kankyo/midori-koen/midori_up/3ryokuka/meiboku_koboku/meiboku_jyosei.html" },
  { org: "名古屋市", title: "保存樹等維持管理助成制度について", url: "https://www.city.nagoya.jp/kurashi/douro/1014896/1044968.html" },
  { org: "福岡市", title: "保存樹", url: "https://www.city.fukuoka.lg.jp/jutaku-toshi/midorisuishin/midori/menu1/01-01.html" },
  { org: "熊本市", title: "保存樹木・保存樹林の指定・助成制度", url: "https://www.city.kumamoto.jp/kiji00324454/index.html" },
  { org: "千葉市", title: "保存樹林", url: "https://www.city.chiba.jp/toshi/koenryokuchi/ryokusei/jurin.html" },
  { org: "船橋市", title: "指定樹木等の制度について（PDF）", url: "https://www.city.funabashi.lg.jp/machi/kouen/004/p001356_d/fil/shiteijumokutounoseido.pdf" },
  { org: "仙台市", title: "生垣づくり助成事業", url: "https://www.city.sendai.jp/ryokukasuishin/kurashi/shizen/midori/shinse/jose/ikegaki.html" },
  { org: "公益財団法人さいたま市公園緑地協会", title: "みどりの街並みづくり助成制度のご案内（PDF）", url: "https://www.sgp.or.jp/library/5c6f9dd8c49fc15e55041b8a/69d8664649758552badaf441.pdf" },
  { org: "公益財団法人横浜市緑の協会", title: "助成事業", url: "https://www.hama-midorinokyokai.or.jp/midori/grant.php" },
  { org: "公益財団法人川崎市公園緑地協会", title: "屋上・壁面緑化／生垣づくり助成", url: "https://www.kawasaki-green.or.jp/furtherance/greening" },
  { org: "公益財団法人相模原市まち・みどり公社", title: "みどりのまちづくり奨励金", url: "https://green.sagamiharashi-machimidori.or.jp/%E9%83%BD%E5%B8%82%E3%81%AE%E7%B7%91%E5%8C%96/%E3%81%BF%E3%81%A9%E3%82%8A%E3%81%AE%E3%81%BE%E3%81%A1%E3%81%A5%E3%81%8F%E3%82%8A%E5%A5%A8%E5%8A%B1%E9%87%91" },
  { org: "新潟市", title: "緑地協定及び生垣等設置費補助金について", url: "https://www.city.niigata.lg.jp/kurashi/park/midori-jyosei/koen2020.html" },
  { org: "名古屋市", title: "みどりの補助金（名古屋市　民有地緑化助成事業）", url: "https://www.city.nagoya.jp/jigyou/douro/1026345/1026346.html" },
  { org: "浜松市", title: "浜松市風致地区内住宅生垣用苗木交付制度の概要", url: "https://www.city.hamamatsu.shizuoka.jp/ryokuka/greening/hanamidori/ikegakikoufu.html" },
  { org: "大阪市", title: "保存樹・保存樹林等、貴重な緑の保全・育成への助成について", url: "https://www.city.osaka.lg.jp/kensetsu/page/0000158867.html" },
  { org: "静岡市", title: "静岡市みどり条例に基づく保存樹木等の指定", url: "https://www.city.shizuoka.lg.jp/s8967/s001654.html" },
  { org: "札幌市", title: "さっぽろ都心みどりのまちづくり助成制度", url: "https://www.city.sapporo.jp/ryokuka/midori/minyuuchijosei/index.html" },
  { org: "京都市", title: "緑化助成制度", url: "https://www.city.kyoto.lg.jp/menu4/category/57-6-0-0-0-0-0-0-0-0.html" },
  { org: "堺市", title: "緑化樹配付【団体の方】（令和8年度申込みについて）※今年度の申込み受付は終了しました", url: "https://www.city.sakai.lg.jp/kurashi/koen/midori_enjoy/shimin/shien/ryokkaju.html" },
  { org: "神戸市", title: "まちの花壇や緑化への助成制度", url: "https://www.city.kobe.lg.jp/a53249/kurashi/machizukuri/flower/josei/index.html" },
  { org: "公益財団法人福岡市緑のまちづくり協会", title: "緑化助成事業", url: "https://www.midorimachi.jp/help/promotion.html" },
  { org: "熊本市", title: "緑化助成制度のご案内　～つながりの森づくり補助金～", url: "https://www.city.kumamoto.jp/kiji00315684/index.html" },
  { org: "広島市", title: "美しい樹木・樹林保存事業補助金のご案内", url: "https://www.city.hiroshima.lg.jp/living/park-green/1021378/1006063/1026394/1018254.html" },
  { org: "広島市", title: "建物の敷地内を緑化する際の助成などはありますか。(FAQID-5581)", url: "https://www.city.hiroshima.lg.jp/faq/community/1001651/1028198/1002575.html" },
  { org: "北九州市", title: "保存樹について", url: "https://www.city.kitakyushu.lg.jp/contents/05900127.html" },
  { org: "北九州市", title: "市街地の緑化", url: "https://www.city.kitakyushu.lg.jp/contents/924_00812.html" },
  { org: "千葉市", title: "保存樹木", url: "https://www.city.chiba.jp/toshi/koenryokuchi/ryokusei/jumoku.html" },
  { org: "千葉市", title: "屋上や壁面への緑化に対する助成制度はありますか。", url: "https://www.city.chiba.jp/faq/toshi/koenryokuchi/ryokusei/2145.html" },
  { org: "公益財団法人岡山市公園協会", title: "緑化事業", url: "https://www.okayama-park.or.jp/greening/" },
  { org: "岐阜市", title: "民有地緑化の補助制度", url: "https://www.city.gifu.lg.jp/info/machizukuri/1007994/1008018/1008026.html" },
  { org: "水戸市", title: "生垣補助の手続きについて", url: "https://www.city.mito.lg.jp/site/ryokuka/30405.html" },
  { org: "西宮市", title: "住まいの緑化助成制度", url: "https://www.nishi.or.jp/kotsu/kankyo/hanatomidori/seido/ikimonokyosei.html" },
  { org: "松山市", title: "緑のまちづくり奨励金制度", url: "https://www.city.matsuyama.ehime.jp/shisetsu/koen/ryokuka/syoureikin.html" },
  { org: "高松市", title: "高松市緑化事業助成制度（生垣設置、ブロック塀撤去等）", url: "https://www.city.takamatsu.kagawa.jp/kurashi/kurashi/josei/kurashi/ryokka.html" },
  { org: "船橋市", title: "樹木の保全", url: "https://www.city.funabashi.lg.jp/machi/kouen/004/p001356.html" },
  { org: "金沢市", title: "民有地緑化助成制度（金沢市スポーツ事業団）", url: "https://www4.city.kanazawa.lg.jp/soshikikarasagasu/midoritohananoka/gyomuannai/3/1/4598.html" },
  { org: "公益財団法人金沢市スポーツ事業団", title: "新築記念樹・協力樹引換券、高木植栽助成券", url: "https://www.kanazawa-sports.jp/green/green-ticket/" },
  { org: "姫路市", title: "県民まちなみ緑化事業", url: "https://www.city.himeji.lg.jp/kurashi/0000002918.html" },
  { org: "鹿児島市", title: "庭の木を保存樹に指定した場合、市からどのような助成を受けられますか。", url: "https://www.city.kagoshima.lg.jp/faq-kankyomachizukuri/hozen/q40.html" },
  { org: "倉敷市", title: "民有地緑化補助金制度", url: "https://www.city.kurashiki.okayama.jp/cityinfo/city-plan/1005997/1011793/1006199.html" },
  { org: "富山市", title: "保存樹木・樹林の指定", url: "https://www.city.toyama.lg.jp/shisei/machizukuri/1010816/1010821/1006773.html" },
  { org: "京都市", title: "京都市の保存樹について", url: "https://www.city.kyoto.lg.jp/kensetu/page/0000020177.html" },
  { org: "京都市", title: "京都市指定保存樹等助成事業実施要綱（PDF）", url: "https://www.city.kyoto.lg.jp/kensetu/cmsfiles/contents/0000020/20177/hozonju.pdf" },
  { org: "神戸市", title: "市民の木、市民の森", url: "https://www.city.kobe.lg.jp/a53249/kurashi/machizukuri/flower/josei/shiminnoki.html" },
  { org: "岡山市", title: "保存樹について", url: "https://www.city.okayama.jp/kurashi/0000068440.html" },
  { org: "長野市", title: "保存樹制度", url: "https://www.city.nagano.nagano.jp/n202500/contents/p001073.html" },
];

function RowTable({ rows }: { rows: Row[] }) {
  return (
    <div className="space-y-4">
      {rows.map((r) => (
        <div key={r.city} className="rounded-2xl border border-border bg-surface p-5">
          <h3 className="font-bold text-text-primary mb-1">
            <Link href={r.href} className="text-primary underline underline-offset-2">
              {r.city}：{r.name}
            </Link>
          </h3>
          <dl className="text-[15px] leading-8 text-text-secondary">
            <div className="flex gap-2">
              <dt className="flex-shrink-0 font-semibold text-text-primary">金額</dt>
              <dd>{r.amount}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="flex-shrink-0 font-semibold text-text-primary">条件</dt>
              <dd>{r.cond}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="flex-shrink-0 font-semibold text-text-primary">窓口</dt>
              <dd>{r.where}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
  );
}

export default function HedgeSubsidyPage() {
  const jsonLd = articleJsonLd({ title: TITLE, description: DESC, updatedIso: UPDATED_ISO, url: PAGE_URL, faqs });

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "庭づくりガイド" }, { label: "政令市・中核市の生垣・緑化助成の一覧" }]} />

      <GuideHeader title={TITLE} updatedIso={UPDATED_ISO} updatedLabel={UPDATED_LABEL}>
        生垣をつくる工事や、古い大木の剪定には、市や外郭団体の助成を使える場合があります。本ページは、政令指定都市20市と、造園ナビにエリアページのある中核市について、2026年11月1日・3日・4日・6日に公式ページを開いて金額・条件・申請先を確認できた市の制度を一覧にしたものです。各市の詳しい条件と業者への依頼の段取りは、市ごとのページで解説しています。金額や受付状況は改定されることがあるため、申請前に必ず各窓口で確認してください。
      </GuideHeader>

      <Toc toc={toc} />

      <Section id="hs-list" title="生垣・植栽の助成（政令市10市）">
        <P>道路に面した場所に生垣を新しく設ける場合を中心とする制度です。浜松市のみ、お金ではなく苗木を交付します。福岡市と熊本市は、生垣のほか庭木（単木）の植栽も対象です。</P>
        <RowTable rows={hedgeRows} />
        <p className="text-sm leading-7 text-text-muted mt-3">出典：各市・外郭団体の公式ページ（2026年11月1日確認）。</p>
      </Section>

      <Section id="hs-core" title="生垣・植栽の助成（中核市6市）">
        <P>造園ナビにエリアページのある中核市のうち、個人宅の生垣・植栽を対象とする制度を公式ページで確認できた市です。西宮市は生垣ではなく、道路沿いに高木・中木を植える接道緑化が中心です。倉敷市は2026年11月4日に確認しました。</P>
        <RowTable rows={coreRows} />
        <p className="text-sm leading-7 text-text-muted mt-3">
          出典：各市・外郭団体の公式ページ（2026年11月1日・4日確認）。中核市の川口市の制度は
          <L href="/area/kawaguchi/">川口で生垣を設置する際の業者選び</L>
          で解説しています。
        </p>
      </Section>

      <Section id="hs-tree" title="保存樹の助成（23市）">
        <P>市が指定した保存樹・保存樹木等の剪定や修繕の経費を助成したり、奨励金を交付したりする制度です。指定を受けていない庭木には使えません。横浜・名古屋・福岡・熊本・千葉・船橋の6市は2026年11月3日、富山市は11月4日、京都・神戸・岡山・長野の4市は11月6日に公式ページで確認しました。</P>
        <RowTable rows={treeRows} />
        <P>相模原・川崎・水戸・金沢・新潟の5市は、2026年11月9日に公式ページで確認しました。</P>
      </Section>

      <Section id="hs-common" title="どの市でも共通する注意点">
        <Cards items={commonItems} alt />
      </Section>

      <Section id="hs-request" title="助成を使うときの業者への伝え方">
        <P>助成の申請では、業者が作る見積書や図面がそのまま申請書類になります。問い合わせの段階で次の点を伝えておくと、手戻りを減らせます。</P>
        <Bullets items={requestItems} />
        <div className="mt-5">
          <Note>
            植え付けの手順と植える位置の考え方は「生垣を新しく植える」、樹種の選び方は「生垣におすすめの品種」で解説しています。見積書の読み方は「見積書の読み方と書面の確認」をご参照ください。
          </Note>
        </div>
      </Section>

      <Section id="hs-hold" title="今回確認できなかった市">
        <P>次の市は、2026年11月1日の確認の時点で、個人宅の生垣を対象とする現行の制度を公式ページで確認できなかったか、対象・受付状況が異なるため、一覧に含めていません。「確認できず」は、制度がないという意味ではありません。</P>
        <Cards items={holdItems} alt />
      </Section>

      <Section id="hs-faq" title="よくある質問">
        <FaqList faqs={faqs} />
      </Section>

      <Section id="hs-sources" title="本ページで参照した公式ページ">
        <SourceList sources={sources} checked="2026年11月1日・3日・4日・6日・9日" />
      </Section>

      <Related
        links={[
          { href: "/guide/hedge-planting/", label: "生垣を新しく植える" },
          { href: "/plant/hedge/", label: "生垣におすすめの品種" },
          { href: "/guide/hedge-care/", label: "生垣の手入れ" },
          { href: "/area/kobe/", label: "見積書の読み方と書面の確認" },
          { href: "/area/gifu/hozonju/", label: "岐阜市の保存樹等補助金" },
          { href: "/area/sakai/kinenju/", label: "堺市の記念樹プレゼントと緑化樹配付" },
        ]}
      />

      <Cta text="助成を使う場合は、業者と着工日を決める前に、各市・団体の窓口へ申請してください。" updatedLabel={UPDATED_LABEL} />
    </article>
  );
}
