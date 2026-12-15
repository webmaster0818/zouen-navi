import Link from "next/link";
import { AREAS } from "./AreaLinks";
import ZnLogo from "./top/ZnLogo";

/** フッターに掲載するお手入れガイド（/guide/*）。ページを追加したらここにも足す。 */
export const GUIDE_LINKS = [
  { href: "/guide/lawn-care/", label: "芝生の手入れ" },
  { href: "/guide/weed-control/", label: "庭の雑草対策" },
  { href: "/guide/neighbor-branch/", label: "越境した枝と根" },
  { href: "/guide/pest-disease/", label: "庭木の害虫と病気" },
  { href: "/guide/drainage/", label: "庭の水はけ" },
  { href: "/guide/green-waste/", label: "剪定枝・草の処分" },
  { href: "/guide/storm-care/", label: "台風・強風への備え" },
  { href: "/guide/tree-roots/", label: "庭木の根と構造物" },
  { href: "/guide/hedge-care/", label: "生垣の手入れ" },
  { href: "/guide/bamboo-vine/", label: "竹・笹・つる植物" },
  { href: "/guide/summer-heat/", label: "夏の高温と水やり" },
  { href: "/guide/fallen-leaves/", label: "落ち葉の手入れ" },
  { href: "/guide/soil-fertilizer/", label: "庭の土と肥料" },
  { href: "/guide/transplant/", label: "庭木の移植・植え替え" },
  { href: "/guide/garden-animals/", label: "庭に来る動物" },
  { href: "/guide/garden-downsizing/", label: "庭じまい" },
  { href: "/guide/fruit-trees/", label: "庭の果樹の手入れ" },
  { href: "/guide/moss-garden/", label: "苔のある庭" },
  { href: "/guide/garden-safety/", label: "庭作業の事故を防ぐ" },
  { href: "/guide/spraying/", label: "住宅地での薬剤散布" },
  { href: "/guide/grass-cutting/", label: "庭・空き地の草刈り" },
  { href: "/guide/hedge-planting/", label: "生垣を新しく植える" },
  { href: "/guide/hedge-subsidy/", label: "政令市・中核市の生垣・緑化助成" },
  { href: "/guide/tree-planting/", label: "庭木を新しく植える" },
  { href: "/guide/winter-care/", label: "冬の庭木の寒さ対策" },
  { href: "/guide/pine-care/", label: "庭の松の手入れ" },
  { href: "/guide/sakura-care/", label: "庭の桜の剪定" },
  { href: "/guide/ume-pruning/", label: "梅の剪定" },
  { href: "/guide/camellia-sasanqua/", label: "ツバキ・サザンカの剪定" },
  { href: "/guide/citrus-care/", label: "庭のミカン（柑橘）の剪定" },
  { href: "/guide/oak-wilt/", label: "カシ・ナラ類とナラ枯れ" },
  { href: "/guide/tree-size-reduction/", label: "大きくなりすぎた庭木" },
  { href: "/guide/dead-tree/", label: "枯れた庭木の見分け方" },
  { href: "/guide/stump-removal/", label: "伐採後の切り株" },
  { href: "/guide/silver-center/", label: "シルバー人材センターへの依頼" },
  { href: "/guide/garden-cleaning/", label: "庭の掃除を業者に頼むとき" },
  { href: "/guide/tree-doctor/", label: "樹木医への相談" },
  { href: "/guide/city-hall-tree-felling/", label: "木の伐採は市役所に頼めるか" },
  { href: "/guide/sodding-cost/", label: "芝張りの費用" },
  { href: "/guide/abandoned-farmland-mowing/", label: "耕作放棄地の草刈り" },
  { href: "/guide/tall-tree-felling-cost/", label: "特殊伐採の費用" },
  { href: "/guide/mansion-planting/", label: "マンションの植栽管理" },
  { href: "/guide/weeding-cost/", label: "草むしりを業者に頼む料金" },
  { href: "/guide/vacant-house-mowing-subsidy/", label: "空き家の草刈りに使える補助金" },
  { href: "/guide/pine-pruning-cost/", label: "松の剪定を業者に頼む費用" },
  { href: "/guide/silver-center-pine/", label: "シルバー人材センターに松の剪定を頼む料金" },
  { href: "/guide/herbicide-spraying-cost/", label: "除草剤の散布を業者に頼む費用" },
  { href: "/guide/artificial-turf-cost/", label: "人工芝の施工を業者に頼む費用" },
  { href: "/guide/lawn-mowing-cost/", label: "芝刈りを業者に頼む料金" },
  { href: "/guide/zouen-ginoushi/", label: "造園技能士とは" },
  { href: "/guide/zouen-sekou-kanri/", label: "造園施工管理技士とは" },
  { href: "/guide/zouen-kouji-gyou/", label: "造園工事業とは" },
  { href: "/guide/silver-center-weeding/", label: "シルバー人材センターに草むしりを頼む料金" },
  { href: "/guide/tree-doctor-exam/", label: "樹木医になるには" },
  { href: "/guide/sentei-shikaku/", label: "剪定の資格" },
  { href: "/guide/garden-designer-shikaku/", label: "ガーデンデザイナーの資格" },
  { href: "/guide/garden-tree-spraying-cost/", label: "庭木の消毒を業者に頼む費用" },
  { href: "/guide/gardener-daily-rate/", label: "植木屋・庭師の日当の目安" },
  { href: "/review/", label: "口コミ・評判まとめ" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#1A2D4A] text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="mb-4"><ZnLogo tone="light" size={34} /></h3>
            <p className="text-white/75 text-sm leading-relaxed">
              庭づくりの業者選びを支援する総合ガイドです。剪定・造園・外構の業者を比較しています。
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-[#C9D6A6]">業者ランキング</h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li><Link href="/ranking/" className="hover:text-white transition-colors">造園業者ランキング</Link></li>
              <li><Link href="/ranking/pruning/" className="hover:text-white transition-colors">剪定専門ランキング</Link></li>
              <li><Link href="/company/oniwa-madoguchi/" className="hover:text-white transition-colors">お庭の窓口</Link></li>
              <li><Link href="/company/oniwa-master/" className="hover:text-white transition-colors">お庭レスキュープロ（旧お庭マスター）</Link></li>
              <li><Link href="/company/oniwa-110/" className="hover:text-white transition-colors">お庭110番</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-[#C9D6A6]">費用・料金</h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li><Link href="/cost/price/" className="hover:text-white transition-colors">庭工事の料金相場</Link></li>
              <li><Link href="/cost/pruning-price/" className="hover:text-white transition-colors">剪定費用ガイド</Link></li>
              <li><Link href="/cost/diy/" className="hover:text-white transition-colors">DIY庭づくりガイド</Link></li>
              <li><Link href="/service/pruning/" className="hover:text-white transition-colors">剪定ガイド</Link></li>
              <li><Link href="/service/felling/" className="hover:text-white transition-colors">伐採費用相場</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-[#C9D6A6]">庭づくりガイド</h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li><Link href="/plant/symbol-tree/" className="hover:text-white transition-colors">シンボルツリー</Link></li>
              <li><Link href="/plant/hedge/" className="hover:text-white transition-colors">生垣の作り方</Link></li>
              <li><Link href="/plant/flower-bed/" className="hover:text-white transition-colors">花壇の作り方</Link></li>
              <li><Link href="/service/japanese-garden/" className="hover:text-white transition-colors">和庭園の作り方</Link></li>
              <li><Link href="/service/maintenance/" className="hover:text-white transition-colors">年間管理カレンダー</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15 pt-6 mb-6">
          <h4 className="font-bold mb-3 text-[#C9D6A6] text-sm">エリア別ガイド</h4>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75 mb-5">
            {AREAS.map((a) => (
              <li key={a.slug}>
                <Link href={`/area/${a.slug}/`} className="hover:text-white transition-colors">
                  {a.city}
                </Link>
              </li>
            ))}
          </ul>
          <h4 className="font-bold mb-3 text-[#C9D6A6] text-sm">庭づくりガイド（お手入れ）</h4>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
            {GUIDE_LINKS.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="hover:text-white transition-colors">
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/15 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-white/60">
          <p>© 2026 造園ナビ All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy/" className="hover:text-white transition-colors">プライバシーポリシー</Link>
            <Link href="/terms/" className="hover:text-white transition-colors">利用規約</Link>
            <Link href="/content-policy/" className="hover:text-white transition-colors">記事の制作ポリシー</Link>
            <Link href="/about/" className="hover:text-white transition-colors">運営者情報</Link>
          </div>
        </div>
        <p className="text-xs text-white/55 mt-3 text-center">
          ※当サイトは一部広告・アフィリエイトリンクを含みます。掲載情報は編集部が独自に調査・執筆しています。
        </p>
      </div>
    </footer>
  );
}
