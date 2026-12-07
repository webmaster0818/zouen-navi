import type { Metadata } from "next";
import Link from "next/link";
import reviewsData from "@/data/reviews.json";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata: Metadata = {
  title: "造園・お庭業者の口コミ・評判まとめ｜実際のGoogle口コミで検証",
  description: "造園・お庭の手入れ・外構サービスや比較サイトを、実際のGoogle口コミと運営会社の公開情報で中立的に検証します。",
  alternates: { canonical: "https://zouen-navi.com/review/" },
};

export default function ReviewIndex() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: "口コミ・評判" }]} />
      <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mt-2 mb-4">造園・お庭業者の口コミ・評判まとめ</h1>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        お庭レスキュープロ（旧お庭マスター）の口コミは、公式サイトの口コミページ（剪定・お庭の手入れ・雑草除去・芝刈りの4ページ）に、2016年11月〜2018年6月の利用者の声14件が掲載されており、評価はすべて★5です。それより新しい口コミは公式サイトでは確認できません（2026年11月26日 公式サイトで確認）。声の内容の内訳と運営会社は
        <Link href="/review/oniwa-master/" className="text-primary underline">お庭レスキュープロ（旧お庭マスター）の口コミ・評判</Link>
        で整理しています。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-4">
        運営会社・公式料金・対応エリアは
        <Link href="/company/oniwa-master/" className="text-primary underline">お庭レスキュープロ（旧お庭マスター）の会社情報・料金</Link>
        にまとめています。
      </p>
      <p className="text-[15px] leading-8 text-text-secondary mb-8">
        実際にGoogleマップへ投稿された口コミと、各社の公開情報をもとに、造園・お庭サービスや比較サイトを中立的に検証します。掲載している口コミは、すべて実際に投稿された口コミまたは公式サイトに掲載された利用者の声です。
      </p>
      <div className="space-y-4">
        {reviewsData.map((r) => (
          <Link key={r.slug} href={`/review/${r.slug}/`}
            className="block rounded-2xl border border-border bg-surface p-5 hover:border-primary transition-colors">
            <div className="flex items-center justify-between gap-3 mb-2">
              <h2 className="font-bold text-text-primary">{r.companyName}の口コミ・評判</h2>
              {(r as any).ratingBlock ? (
                <span className="text-sm text-text-muted whitespace-nowrap">
                  <span className="text-warning">★</span> {(r as any).ratingBlock.rating}（{(r as any).ratingBlock.reviewCount}件）
                </span>
              ) : (
                <span className="text-xs text-text-muted whitespace-nowrap">公式の声</span>
              )}
            </div>
            <p className="text-sm text-text-secondary line-clamp-2 leading-7">{r.summary}</p>
            <p className="mt-2 text-xs text-text-muted">最終更新：{r.updatedAt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
