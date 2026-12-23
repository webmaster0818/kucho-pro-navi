import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { SHAPE_PAGES } from "@/data/shapes";
import { Sources } from "@/components/MakerParts";

const CHECKED = "2026-12-23";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/type/" },
  title: "業務用エアコンの種類比較｜天井カセット・壁掛け・床置きの違い",
  description:
    "業務用エアコンの種類（天井カセット型・壁掛け型・床置き型・天井吊り型）を、取り付ける場所・天井や床への影響・見積もりで確認する点で比較します。フィルター清掃や点検を自分で行えるか、設置工事で確認したい点もまとめました。",
};

const TypeIcon = ({ name }: { name: string }) => {
  if (name.includes("4方向")) return <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/></svg>;
  if (name.includes("2方向")) return <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="3" x2="12" y2="21"/></svg>;
  if (name.includes("壁掛け")) return <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="2" y="7" width="20" height="8" rx="2"/><line x1="8" y1="15" x2="8" y2="19"/><line x1="16" y1="15" x2="16" y2="19"/></svg>;
  if (name.includes("床置き")) return <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="7" y="2" width="10" height="16" rx="2"/><line x1="4" y1="20" x2="20" y2="20"/></svg>;
  if (name.includes("天井吊り")) return <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><line x1="12" y1="2" x2="12" y2="6"/><rect x="4" y="6" width="16" height="8" rx="2"/><line x1="8" y1="14" x2="6" y2="20"/><line x1="16" y1="14" x2="18" y2="20"/></svg>;
  return <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><rect x="2" y="7" width="20" height="8" rx="2"/></svg>;
};

const types = [
  {
    name: "天井カセット型（4方向）",
    slug: "tenkase-4",
    description: "天井に埋め込み、パネルの4辺から風を出す形です。",
    points: [
      "本体が天井裏に収まり、室内に見えるのはパネル部分です",
      "天井に開口を設ける工事が必要です",
      "床面と壁面を使わずに設置できます",
    ],
    checks: [
      "天井裏の高さが、機種ごとの必要寸法に足りるか",
      "席や作業場所に風が直接当たらない配置にできるか",
      "フィルター清掃のときにグリルへ安全に手が届くか",
    ],
  },
  {
    name: "天井カセット型（2方向）",
    slug: "tenkase-2",
    description: "天井に埋め込み、向かい合う2方向に風を出す形です。",
    points: [
      "本体が天井裏に収まり、天井に開口を設ける工事が必要です",
      "風が2方向に出るため、部屋の長い辺に沿って風を送る配置を検討できます",
    ],
    checks: [
      "吹き出す向きと部屋の形が合っているか",
      "天井裏の高さが、機種ごとの必要寸法に足りるか",
    ],
  },
  {
    name: "壁掛け型",
    slug: "kabekake",
    description: "壁の上部に取り付ける形です。",
    points: [
      "本体を天井に埋め込まないため、天井の開口は不要です",
      "壁面に本体の幅の分の場所が必要です",
    ],
    checks: [
      "取り付ける壁に、本体を支えられる下地があるか",
      "棚や看板が吹き出しをふさがないか",
      "排水（ドレン）の配管をどこへ通すか",
    ],
  },
  {
    name: "床置き型",
    slug: "yukaoki",
    description: "床に置いて設置する形です。",
    points: [
      "本体を天井や壁に取り付けないため、天井に設置できない場所の選択肢になります",
      "本体を置く分の床面積が必要です",
    ],
    checks: [
      "本体の前に荷物や什器を置かずに済む場所があるか",
      "転倒を防ぐ固定の方法が見積もりに含まれるか",
    ],
  },
  {
    name: "天井吊り型",
    slug: "tenturi",
    description: "天井から吊り下げ、本体が室内に見える形です。",
    points: [
      "本体を天井裏に収めないため、天井裏の高さが足りない場所でも検討できます",
      "床面を使わずに設置できます",
    ],
    checks: [
      "吊り下げる部分の強度と、地震の揺れへの対策",
      "フィルター清掃のときに本体へ安全に手が届くか",
    ],
  },
];

const sources = [
  { label: "環境省「業務用冷凍空調機器ユーザーによる簡易点検の手引き（業務用エアコン編）」", url: "https://www.env.go.jp/earth/airconditioner.pdf" },
  { label: "国土交通省「公共建築改修工事標準仕様書（機械設備工事編）令和7年版（修補版）」2.1.12・2.1.13", url: "https://www.mlit.go.jp/gobuild/content/001967517.pdf" },
];

export default function TypeGuidePage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "ガイド" },
            { label: "機種タイプ比較" },
          ]}
        />

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          業務用エアコンの種類比較ガイド
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          業務用エアコンには大きく分けて「天井カセット型」「壁掛け型」「床置き型」「天井吊り型」があります。天井裏に本体を収められる高さがあればカセット型、天井に開口を設けられなければ壁掛け型・天井吊り型・床置き型が候補になります。取り付ける場所と、見積もりで確認する点を形ごとにご説明します。
        </p>

        {/* Quick Comparison */}
        <div className="overflow-x-auto mb-10">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#1E40AF] text-white">
                <th className="p-3 text-left">種類</th>
                <th className="p-3 text-left">取り付ける場所</th>
                <th className="p-3 text-left">天井の開口</th>
                <th className="p-3 text-left">室内で必要な場所</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["天井カセット（4方向）", "天井に埋め込み", "必要", "天井面（パネル部分）"],
                ["天井カセット（2方向）", "天井に埋め込み", "必要", "天井面（パネル部分）"],
                ["壁掛け型", "壁の上部", "不要", "壁面"],
                ["床置き型", "床", "不要", "床面"],
                ["天井吊り型", "天井から吊り下げ", "不要（本体は室内に見える）", "天井の下の空間"],
              ].map(([type, place, opening, space], i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="p-3 font-medium text-gray-800">{type}</td>
                  <td className="p-3 text-gray-600">{place}</td>
                  <td className="p-3 text-gray-600">{opening}</td>
                  <td className="p-3 text-gray-600">{space}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray-500 -mt-6 mb-10 leading-relaxed">
          ※床置き型・天井吊り型でも、配管やダクトの経路によって天井や壁に穴を開ける工事が必要になる場合があります。費用は形・機種・馬力・設置条件で変わるため、業者の見積もりで確認してください。馬力別の専門店の掲載価格は<Link href="/cost-index/" className="text-[#1E40AF] underline">早見インデックス</Link>に出典とあわせて掲載しています。
        </p>

        {/* Detailed Cards */}
        <div className="space-y-8">
          {types.map((type) => (
            <div key={type.name} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <TypeIcon name={type.name} />
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{type.name}</h2>
                  <p className="text-gray-600 text-sm">{type.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="font-bold text-[#059669] mb-2 text-sm">形の特徴</h3>
                  <ul className="space-y-1 text-xs text-gray-700">
                    {type.points.map((p) => (
                      <li key={p} className="flex items-start gap-1">
                        <span className="text-[#059669]">•</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-[#F1F5F9] rounded-lg p-4">
                  <h3 className="font-bold text-[#1E40AF] mb-2 text-sm">見積もりで確認する点</h3>
                  <ul className="space-y-1 text-xs text-gray-700">
                    {type.checks.map((c) => (
                      <li key={c} className="flex items-start gap-1">
                        <span className="text-[#1E40AF]">•</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-sm">
                <Link href={`/guide/type/${type.slug}/`} className="text-[#1E40AF] underline">{type.name}の各社の名称と特長を見る</Link>
              </p>
            </div>
          ))}
        </div>

        <section className="mt-10 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">掃除・点検を自分で行えるか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            環境省の簡易点検の手引きは、フィルターをこまめに清掃するよう案内しています。一方で、天井が高く、高い脚立などを使わないと取り外せない場合は危険なため、専門業者に依頼するよう求めています。グリルを外して室内機の熱交換器の霜付きを確認する点検も、同じ扱いです。
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            天井カセット型と天井吊り型は、設置する高さで手入れのしやすさが変わります。手引きには、グリルが自動で昇降し、フィルターを取り外しやすい機種もあると記載されています。高い位置に設置する場合は、昇降グリルの有無と、清掃を業者に依頼したときの費用を見積もりの段階で確認してください。
          </p>
        </section>

        <section className="mt-10 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">設置工事で確認したいこと</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            国土交通省が官庁施設の改修工事に使う標準仕様書では、マルチパッケージ形空気調和機などの屋内機のうち、天井吊形とカセット形は、地震力の計算または製造者の試験に基づいて設置するとしています（構造体からの距離を短くして揺れを抑え、落下を防げる場合を除く）。床置形は、基礎の施工方法が標準図で定められています。
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            官庁施設の工事を対象とした仕様書ですが、店舗や事務所で天井に取り付ける形を選ぶときは、吊りボルトの固定方法と揺れ止めの有無を業者に確認する際の参考になります。
          </p>
        </section>

        <section className="mt-10 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">形ごとの詳しいページ</h2>
          <p className="text-sm text-gray-600 mb-3">形ごとに、各社の公式名称・形式と特長を、メーカー公式ページをもとに個別に解説しています。</p>
          <ul className="space-y-2 text-sm">
            {SHAPE_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/guide/type/${p.slug}/`} className="text-[#1E40AF] underline">{p.title}</Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10">
          <Sources sources={sources} checked={CHECKED} label="環境省・国土交通省の資料をもとに当サイトで要約" />
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-600 mb-4 text-sm">
            機種タイプの選定に迷う場合は、専門業者へのご相談をおすすめします
          </p>
          <Link
            href="/ranking/"
            className="inline-block bg-[#1E40AF] hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            業者に相談する →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
