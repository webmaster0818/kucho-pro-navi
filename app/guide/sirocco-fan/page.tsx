import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "三菱電機・文部科学省・国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/sirocco-fan/" },
  title: "シロッコファンとは｜多翼送風機の仕組みとプロペラファン・ターボファンとの違い",
  description: "シロッコファン（多翼送風機）は、前向きの羽根を円筒状に並べ、遠心力で送風するファンです。風量・騒音・圧力の比較、使われる機器、空調機での仕様、換気設備での選び方を公式資料で整理しました。",
};

const faqs = [
  {
    "q": "シロッコファンとプロペラファンは、どちらを選べばよいですか？",
    "a": "ダクトにつなぐ場合や外の風の影響を受ける場所ではシロッコファン、壁に直接付けて多くの風量を得たい場合はプロペラファンが目安です。文部科学省の資料は、プロペラファンについて、圧力差が取れないため外の風が強い地域や高層階では使用できないとしています。"
  },
  {
    "q": "シロッコファンが逆回転すると、風の向きは逆になりますか？",
    "a": "三菱電機の基礎知識では、多翼ファンなどの遠心形は逆回転でも風の流れは同じとされています。プロペラファンは逆回転で風の流れが逆になります。国土交通省の建築保全業務共通仕様書は、送風機の点検項目に、電動機の回転方向が正しいことの確認（1年ごと）を挙げています。"
  },
  {
    "q": "送風機のVベルトは、どのくらいの間隔で点検しますか？",
    "a": "国土交通省の建築保全業務共通仕様書（令和5年版）は、送風機のVベルトの緩み・摩耗・損傷等の有無を6か月ごとに点検するとしています。ベルトを使わない電動機直動形は、この項目の対象外です。"
  },
  {
    "q": "ストレートシロッコファンとは何ですか？",
    "a": "吸込口と吐出口を直線上に配置したシロッコファンで、三菱電機の独自の名称です。ダクトを曲げずに接続でき、板金の箱で囲われているため、シロッコファンより騒音が小さいと案内されています。"
  },
  {
    "q": "業務用エアコンの空調機にもシロッコファンは使われていますか？",
    "a": "使われています。国土交通省の標準仕様書では、ユニット形空気調和機とファンコイルユニットの送風機の羽根形状を、多翼形又は後向き羽根形としています。"
  }
];

const sources = [
  {
    "label": "三菱電機「換気扇・送風機の基礎」（送風機の風量と風圧・主な羽根の種類）",
    "url": "https://www.mitsubishielectric.co.jp/ldm/ventilationfan/knowledge/detail_02.html"
  },
  {
    "label": "三菱電機「ストレートシロッコファン」",
    "url": "https://www.mitsubishielectric.co.jp/ldm/industrialfan/airconditioning/st/"
  },
  {
    "label": "文部科学省「学校施設の換気設備に関する調査研究報告書」第2章（ファンの種類・2027年1月2日確認）",
    "url": "https://www.mext.go.jp/a_menu/shisetu/shuppan/04062201/013.htm"
  },
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土交通省「建築保全業務共通仕様書 令和5年版」表4.4.8 送風機（PDF・2027年1月2日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/001707660.pdf"
  }
];

export default function SiroccoFanPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "シロッコファン" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">シロッコファン（多翼送風機）とは｜仕組みと他のファンとの違い</h1>
        <UpdatedNote checked="2027-01-02" label="国土交通省・文部科学省の公式資料" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">シロッコファンは、円筒状に並んだ多数の羽根を回し、遠心力で空気を送るファンです。多翼ファン、多翼送風機とも呼びます。小形でも圧力（静圧）を取れるため、天井裏などの狭い場所でダクトにつないで排気する用途に使われます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">プロペラファンとの大きな違いは、風の向きと圧力です。プロペラファンは軸に沿って風を送り、多くの風量を得られますが、圧力は低めです。シロッコファンは軸と直角の方向へ風を送り、風量は少なめでも圧力が高いファンです（三菱電機）。</p>
        </div>

        <DataTable
          caption="シロッコファンと他のファンの比較"
          head={["ファンの種類", "風の流れ", "風量", "騒音", "圧力", "使われる機器の例"]}
          rows={[
            ["シロッコファン（多翼ファン）", "軸に対して直角（遠心方向）", "少", "中", "高", "ダクト用換気扇、レンジフードファン（深形）、ロスナイ"],
            ["ターボファン", "軸に対して直角（遠心方向）", "中", "中", "高", "レンジフードファン（浅形）"],
            ["プロペラファン", "軸に沿って直線的", "多", "低", "低", "標準換気扇、パイプ用ファン"],
            ["斜流ファン", "軸に対して斜め", "中", "低", "中", "斜流ダクトファン"],
            ["横流ファン（クロスフローファン）", "軸を横切る", "中", "低", "低", "エアースイングファン"],
          ]}
          note="三菱電機「主な羽根と換気扇・送風機の種類」の相対比較による。プロペラファンは標準換気扇などに使う形の値で、有圧換気扇などの形は圧力が中程度です。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">圧力が高いとダクトに向く理由</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">換気扇でいう風圧は、一般に静圧を指します。長いダクトや小さな給気口は空気の流れの抵抗になり、抵抗が大きいほど、ファンには高い静圧が求められます。静圧が足りないと、カタログに記載された風量より実際の風量が少なくなります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">選定では、横軸に風量、縦軸に静圧をとった曲線（Q-H特性、静圧・風量特性）を使います。最大風量だけで比べず、ダクトをつないだ状態の静圧で必要な風量が出るかを、施工業者にご確認ください。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">シロッコファンの長所と短所</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>大きな静圧を取れるため、ダクトに接続する場合や、外部の風の影響を受ける場所でも給気・排気ができます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>小形で風量と圧力を必要とする場所に使えます。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>騒音が大きく、価格は比較的高いとされています。</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">1つ目と3つ目の性質は文部科学省の報告書、2つ目は三菱電機の資料によります。</p>
        </section>
        <DataTable
          caption="公共建築の標準仕様書での多翼形送風機の扱い"
          head={["項目", "内容"]}
          rows={[
            ["対象の規格", "JIS B 8331「多翼送風機」"],
            ["構成", "ケーシング、羽根車、主軸、軸受け、電動機など"],
            ["駆動方式", "Vベルト駆動形。呼び番号2未満の小形は電動機直動形でもよい"],
            ["羽根車の材質", "防錆処理などを施した鋼板、又はアルミニウム材"],
            ["ダクトとの接続", "たわみ継手を用いる"],
            ["天井吊りの小形（呼び番号2未満）", "吊り用ボルトにブレース等による振れ止めを施したものでもよい"],
            ["消音ボックス付送風機", "外装は厚さ0.8mm以上の鋼板。内側にグラスウール吸音ボード（40K・厚さ25mm）又は同等以上の材料を貼る"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.11.1・1.11.3・2.1.18.1による。公共建築の工事に適用される仕様で、一般の換気扇の基準ではありません。2026年12月16日確認。"
        />
        <DataTable
          caption="送風機の点検項目と周期（国の保全業務の仕様書）"
          head={["点検する部分", "標準的な周期", "主な点検内容"]}
          rows={[
            ["Vベルト・Vプーリ", "6か月ごと", "電動機直動形を除く。ベルトの緩み・摩耗・損傷、プーリの摩耗・損傷と芯だしの良否"],
            ["軸受", "6か月ごと", "発熱、異常音、異常振動"],
            ["電動機", "6か月ごと", "発熱の異常（外部から調べられる場合）、絶縁抵抗、運転電流が定格値以下であること"],
            ["電動機の回転方向", "1年ごと", "回転方向が正しいこと"],
            ["羽根車", "1年ごと", "汚れ・変形・腐食、ボルトの緩み、ケーシング等に接触していないこと"],
            ["天井吊りの金具", "6か月ごと", "脱落防止・吊り支持等の金具の緩みと腐食"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」表4.4.8「送風機」の周期Ⅰ（標準的な点検周期）から主な項目を要約。シロッコファンに限らない送風機全般の項目で、国の建築物の保全業務に使われる仕様書です。2027年1月2日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">更新や修理を依頼するときに伝えること</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">次の点がそろうと、代わりの機種を選びやすくなります（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>銘板に記載された形名、電源の種類、電動機の出力</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダクトの寸法と、屋外までのおおよその長さや曲がりの数</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>音や振動の変化と、その症状に気づいた時期</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>厨房の排気など、油や湿気を含む空気を扱うかどうか</span></li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連する設備のガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">空気を送る経路は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、吹出口と吸込口は<Link href="/guide/diffuser/" className="text-[#1E40AF] underline">制気口とは</Link>、換気と同時に熱を回収する機器は<Link href="/guide/heat-exchange-ventilation/" className="text-[#1E40AF] underline">全熱交換器とは</Link>、多翼形の送風機を組み込む大型の空調機は<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>で扱っています。静圧と動圧の違いや機外静圧の見方は<Link href="/guide/static-pressure/" className="text-[#1E40AF] underline">静圧とは</Link>にまとめています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
