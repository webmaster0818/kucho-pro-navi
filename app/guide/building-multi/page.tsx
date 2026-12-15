import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-13";
const SRC_LABEL = "ダイキン工業・三菱電機・日立・パナソニック・三菱重工の公式ページ";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/building-multi/" },
  title: "ビル用マルチエアコンとは｜店舗用との違い・5社のシリーズ・R32の安全対策",
  description: "ビル用マルチエアコンは、1台の室外機に複数の室内機をつなぎ、部屋ごとに運転できる業務用エアコンです。店舗・オフィス用との違い、冷暖切換と冷暖同時の違い、ダイキン・三菱電機など5社のシリーズ、2025年4月以降のR32機の安全対策と毎年の検査を公式ページ（2026年12月13日確認）で整理しました。",
};

const faqs = [
  {
    "q": "ビル用マルチとパッケージエアコンの違いは何ですか？",
    "a": "室内機を個別に運転できるかどうかです。店舗・オフィス用のパッケージエアコンは、室外機1台に室内機1台、またはツインなどの同時運転で組み合わせます。ビル用マルチは1つの系統に多くの室内機をつなぎ、室内機ごとに運転と設定温度を変えられます。"
  },
  {
    "q": "VRV とは何ですか？",
    "a": "ダイキン工業のビル用マルチエアコンのシリーズ名です。ほかのメーカーでは、三菱電機の「シティマルチ」、日立の「フレックスマルチ」、三菱重工の「ハイパーマルチ」などがあります。"
  },
  {
    "q": "今使っている R410A のビル用マルチは使えなくなりますか？",
    "a": "使えなくなるわけではありません。2025年4月に変わったのは、新設用の冷暖切換機種をメーカーが R410A で出荷できなくなったことです。更新用の機種は除かれており、日立やパナソニックは既設配管を使う R410A の機種を掲載しています（2026年12月13日確認）。"
  },
  {
    "q": "回路検査は毎年必要ですか？",
    "a": "安全対策を講じた R32 のビル用マルチでは、1年に1回以上の検査と記録がガイドラインで求められています（ダイキン工業・三菱電機）。集中コントローラーでの一括検査や遠隔での自動検査に対応した機種もあるため、導入時に検査の方法と費用を確認します。"
  }
];

const sources = [
  {
    "label": "ダイキン工業「業務用マルチエアコン（ビル用マルチ）」",
    "url": "https://www.ac.daikin.co.jp/vrv"
  },
  {
    "label": "ダイキン工業「VRV7シリーズ 室外ユニット一覧」",
    "url": "https://www.ac.daikin.co.jp/vrv/vrv_7/outdoorunit"
  },
  {
    "label": "ダイキン工業「業務用エアコンの選び方」",
    "url": "https://www.ac.daikin.co.jp/customercenter/useful/article/28"
  },
  {
    "label": "ダイキン工業「R32machiマルチ」",
    "url": "https://www.ac.daikin.co.jp/vrv/machi_multi"
  },
  {
    "label": "ダイキン工業「ビル用マルチエアコン安全対策ガイド」",
    "url": "https://www.ac.daikin.co.jp/vrv/r32-shiteiseihin"
  },
  {
    "label": "三菱電機「ビル用マルチエアコン 室外ユニット」",
    "url": "https://www.mitsubishielectric.co.jp/ldm/multi/outdoorunit/"
  },
  {
    "label": "三菱電機「低GWP冷媒R32のご紹介」",
    "url": "https://www.mitsubishielectric.co.jp/ldm/multi/r32/index.html"
  },
  {
    "label": "日立「ビル用マルチエアコン」",
    "url": "https://www.hitachi-gls.co.jp/products/building/"
  },
  {
    "label": "パナソニック「ビル用マルチエアコン」",
    "url": "https://panasonic.co.jp/hvac-cc/biz/products/build/"
  },
  {
    "label": "パナソニック「3WAYマルチ」（ガスヒートポンプエアコンの冷暖同時運転）",
    "url": "https://panasonic.co.jp/hvac-cc/biz/products/ghp/3way-multi"
  },
  {
    "label": "三菱重工サーマルシステムズ「ビル用マルチエアコン」",
    "url": "https://www.mhi-mth.co.jp/business/air-conditioner-for-business/multi-air-conditioner-for-building/"
  }
];

export default function BuildingMultiPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "ビル用マルチエアコン" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">ビル用マルチエアコンとは｜5社のシリーズとR32の安全対策</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">ビル用マルチエアコンは、1つの室外機の系統に複数の室内機をつなぎ、部屋ごとに運転や温度を変えられる業務用エアコンです。事務所ビル・ホテル・病院など、部屋数の多い建物の個別空調に使われます。ダイキンの「VRV」、三菱電機の「シティマルチ」がこの区分です。</p>
          <p className="text-gray-800 leading-relaxed mt-3">店舗・オフィス用エアコンとの大きな違いは、室内機を個別に運転できることです。2025年4月以降は新設用の冷媒が R410A から R32 に移り、建物の条件によっては検知器・警報器・遮断弁などの安全対策と、1年に1回以上の回路検査が必要です。</p>
        </div>

        <DataTable
          caption="ビル用マルチと店舗・オフィス用エアコンの違い"
          head={["比較項目", "ビル用マルチエアコン", "店舗・オフィス用エアコン"]}
          rows={[
  [
    "室内機の運転",
    "室内機ごとに個別に運転・設定できる",
    "1台、またはツインなどの同時運転が基本"
  ],
  [
    "馬力の例",
    "ダイキン VRV7 高効率モデル：8〜54馬力（22.4〜150kW）",
    "ダイキンの選び方の表：1.5〜10馬力（P40〜P280形）"
  ],
  [
    "向く建物",
    "部屋数が多いビル・ホテル・病院など",
    "1室〜数室の店舗・事務所"
  ],
  [
    "中間の機種",
    "店舗・事務所用マルチ（3〜12馬力）：個別運転ができる小規模向け",
    "—"
  ]
]}
          note="馬力はダイキン工業の VRV7 シリーズと R32machiマルチ、「業務用エアコンの選び方」による。「向く建物」は各社の公式ページの用途の記載をもとに当サイトが整理しました。2026年12月13日確認。"
        />

        <DataTable
          caption="5社のビル用マルチエアコン（公式ページの掲載シリーズ）"
          head={["メーカー", "主なシリーズ", "公式ページの記載"]}
          rows={[
  [
    "ダイキン",
    "VRV7シリーズ（R32）・VRVシリーズ（R410A）",
    "VRV7 は高効率モデル8〜54馬力のほか、ハイグレードモデルと冷暖フリーを掲載"
  ],
  [
    "三菱電機",
    "シティマルチ・グランマルチ",
    "冷暖切換の高効率シリーズは8〜50馬力、冷暖同時の標準シリーズは8〜36馬力（いずれも新設）"
  ],
  [
    "日立",
    "フレックスマルチ・フレックスマルチ-mini",
    "R32 の新設機と、既設配管を使う R410A のリニューアル型、寒冷地向けの「寒さ知らず」"
  ],
  [
    "パナソニック",
    "UXP6シリーズ・UX6シリーズ・UL6シリーズ",
    "R32 の新設機。UL6 は横吹き形の miniマルチ。既設配管対応は R410A のシリーズ"
  ],
  [
    "三菱重工",
    "ハイパーマルチLXZ・冷暖フリーマルチLXR4",
    "更新専用機「リフレッシュマルチ」も掲載"
  ]
]}
          note="各社の公式ページ（2026年12月13日確認）に掲載されているシリーズから、当サイトが主なものを抜き出しました。並びは順位ではありません。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">冷暖切換と冷暖同時の違い</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷暖切換は、1つの系統の室内機が冷房か暖房のどちらかにそろう方式です。冷暖同時は、同じ系統の中で冷房する部屋と暖房する部屋を分けられます。名称は、三菱電機が「冷暖同時」、ダイキンと三菱重工が「冷暖フリー」です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">パナソニックは、日差しの影響で室温の差が大きい建物や、年間を通して冷房が必要な部屋がある建物に冷暖同時の方式が適するとしています。三菱電機はホテルや病院を例に挙げています。どの部屋も同じ時期に冷房と暖房を切り替えるのであれば、冷暖切換で対応できます。</p>
        </section>

        <DataTable
          caption="R32 のビル用マルチで必要になる安全対策"
          head={["項目", "内容"]}
          rows={[
  [
    "対象になった時期",
    "2025年4月。R410A を封入した新設用の冷暖切換機種は、メーカーから出荷できなくなった（更新用の機種を除く）"
  ],
  [
    "要否の判断",
    "冷媒がすべて室内に漏れた場合の濃度で判定。燃焼する下限の濃度（LFL）の1/4以下であれば追加の対策は不要"
  ],
  [
    "検知器・警報器",
    "対策が必要な場合は設置が必須"
  ],
  [
    "遮断弁または換気設備",
    "どちらかを選ぶ。換気の場合は1室あたり163㎥/h以上の換気量などの条件がある"
  ],
  [
    "回路検査",
    "1年に1回以上。検知器の信号で警報器と安全装置が正しく動くかを確かめ、結果を記録・保管する"
  ],
  [
    "冷媒センサーの交換",
    "5年に1回"
  ]
]}
          note="三菱電機「低GWP冷媒R32のご紹介」とダイキン工業「ビル用マルチエアコン安全対策ガイド」による。判断の基準は日本冷凍空調工業会のガイドライン（JRA GL-20・GL-16）です。実際の要否は、部屋の容積や地下室の有無などで変わるため、設備の設計者・施工業者にご確認ください。2026年12月13日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">導入・更新の前に確認すること</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>部屋ごとの個別運転が必要か。必要なければ、店舗・オフィス用エアコンの組み合わせも比較の対象になります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷房と暖房を同時に使う部屋があるか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>新しい冷媒配管を引くか、既設の配管を使うか。更新用の機種は新設用と別に用意されています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>安全対策の機器と工事が見積もりに含まれているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>毎年の回路検査とセンサー交換、フロン排出抑制法の点検を誰が行うか</span></li>
          </ul>
          <p className="text-sm text-gray-600 mt-4 leading-relaxed">3〜12馬力の小規模向けは<Link href="/maker/daikin/r32-machi-multi/" className="text-[#1E40AF] underline">ダイキン R32 machiマルチ</Link>と<Link href="/maker/mitsubishi-electric/fit-multi/" className="text-[#1E40AF] underline">三菱電機 Fitマルチ</Link>、既設配管の再利用は<Link href="/guide/renewal-model/" className="text-[#1E40AF] underline">更新専用機種</Link>、ガスエンジンで動かす方式は<Link href="/guide/ghp/" className="text-[#1E40AF] underline">GHP（ガスヒートポンプエアコン）</Link>、建物全体を1か所の熱源で空調する方式は<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、外気の処理を受け持つ機器は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>、R32 と R410A の違いと切り替えの目標年度は<Link href="/guide/r32/" className="text-[#1E40AF] underline">R32冷媒とは</Link>でご説明しています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
