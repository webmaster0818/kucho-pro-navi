import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "国土交通省・環境省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/motor-damper/" },
  title: "モーターダンパーとは｜手動の風量調節ダンパーとの違いと外気・還気ダンパーの自動制御",
  description: "モーターダンパー（電動ダンパー）は、電動機で羽根を動かし、ダクトの風量や空気の経路を自動で切り替える装置です。手動の風量調節ダンパーとの違い、外気冷房やウォーミングアップ制御での動き、点検口の確認を国土交通省の標準仕様書で整理しました。",
};

const faqs = [
  {
    "q": "モーターダンパーと電動ダンパーは別のものですか？",
    "a": "国土交通省の標準仕様書では、自動制御の機器として「電動ダンパー」の項があり、電動機を組み合わせたダンパーを定めています。同じ仕様書の床吹出口の項には「モーターダンパー」の語も出てきます。製品名では、モーターダンパーのほか、英語の頭文字からMDと表記されることがあります。"
  },
  {
    "q": "防火ダンパーの代わりに使えますか？",
    "a": "役割が違うため、代わりにはなりません。防火ダンパーは温度ヒューズと連動して閉じる構造で、防火区画を貫通するダクトなどに設けます。必要な場所は設計者にご確認ください。"
  },
  {
    "q": "停電のときはどうなりますか？",
    "a": "駆動部の種類で異なります。電源が切れたときに決まった位置へ戻る形と、その位置で止まる形があるため、製品の仕様書で確認が必要です。外気のダンパーでは、停止時に閉じる設定かどうかを業者にご確認ください。"
  },
  {
    "q": "家庭用や店舗用のエアコンにも付いていますか？",
    "a": "ダクトで外気や還気を扱う設備で使う部品のため、室内機と室外機だけで構成されるエアコンでは、通常、外気用のモーターダンパーを確認する場面はありません。換気設備や外調機を併用している建物では、その系統に設けられている場合があります。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「予冷予熱時の取入停止・ナイトパージ制御等の外気導入の適正な運用の実施」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_131.pdf"
  },
  {
    "label": "環境省「温室効果ガス排出削減等指針」対策資料「外気を利用した空気調和システムの導入」（PDF）",
    "url": "https://www.env.go.jp/earth/ondanka/gel/ghg-guideline/search/pdf/01_114.pdf"
  }
];

export default function MotorDamperPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "モーターダンパー" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">モーターダンパーとは｜手動ダンパーとの違いと使われる制御</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">モーターダンパーは、ダクトの中の羽根を電動機で動かし、風量を変えたり空気の通り道を開閉したりする装置です。国土交通省の公共建築工事標準仕様書では「電動ダンパー」の名称で、ダンパー本体、電動機、両者をつなぐリンケージなどを組み合わせたもの、又は本体と駆動部を直結したものと定めています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">手動の風量調節ダンパーは、人がハンドルで開度を決めて固定します。モーターダンパーは温度やCO₂濃度、空調機の運転状態に応じた信号で動くため、外気の取入れ量を季節や時間帯で変える制御に使われます。</p>
        </div>

        <DataTable
          caption="手動・電動・防火用のダンパーの違い"
          head={["種類", "動かす仕組み", "主な用途"]}
          rows={[
            ["モーターダンパー（電動ダンパー）", "電動機などの駆動部が、制御の信号を受けて羽根を動かす", "外気・還気・排気の切り替え、風量の自動制御"],
            ["風量調節ダンパー", "開度表示付き操作ハンドルによる手動式", "系統ごとの風量の調整"],
            ["逆流防止ダンパー", "ウエイトの補助と逆向きの気流で閉じる", "空気の逆流の防止"],
            ["防火ダンパー", "温度ヒューズと連動して自動的に閉じる", "火災時にダクトを閉鎖"],
            ["防煙ダンパー", "煙感知器と連動して自動的に閉じる", "煙の広がりの防止"],
          ]}
          note="作動の仕組みは国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」の風量調節ダンパー・防火ダンパー等と電動ダンパーの項による。用途は当サイトが整理しました。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">本体の構造は風量調節ダンパーと共通</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">標準仕様書は、電動ダンパーの本体の構造と材質を、手動の風量調節ダンパーと同じ規定によるとしています。ケーシングと羽根は厚さ1.2mm以上の鋼板で、長方形のダクトでは、高さ250mm以内ごとに羽根を1枚設けます。羽根が2枚以上になる場合は、隣り合う羽根が逆向きに回る対向翼とし、羽根同士の重なりは15mm程度です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">違いは駆動部にあります。仕様書が駆動部に求めているのは、作動に必要なトルクを有することです。ダクトが大きくなり羽根の枚数が増えるほど、動かす力の確認が重要になります。</p>
        </section>
        <DataTable
          caption="空調機の自動制御とダンパーの動き"
          head={["制御の名称", "ダンパーの動き", "ねらい"]}
          rows={[
            ["外気冷房制御", "外気と室内（還気）の熱量などを比べ、有効なときに外気取入れと還気のダンパーを制御して外気を取り入れる", "冷房の省エネルギー"],
            ["ウォーミングアップ制御", "空調機の起動から一定時間、外気を遮断して運転する", "立上り時間の短縮と省エネルギー"],
            ["CO₂制御", "室内（還気）のCO₂濃度が設定値を超えない範囲で、外気の取入れ量を抑える", "外気負荷の削減"],
            ["外気取入れ・還気ダンパー制御", "送風量が変わる運転でも、必要な外気量を確保するように調節する", "換気量の確保"],
            ["停止時のインターロック制御", "空調機の停止時に安全側へ動かす（例：外気・排気は全閉、還気は全開）", "停止中の外気の侵入などの防止"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」表4.1.7（空調機用DDC機能）をもとに当サイトが要約しました。停止時のねらいは当サイトの整理です。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">外気の遮断でどのくらい省エネルギーになるか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">環境省の温室効果ガス排出削減等指針の資料は、空調の運転開始から就業開始までの予冷・予熱の時間に、外気取入れダンパーを閉じるなどして外気を止める方法を紹介しています。延床面積6,000㎡程度の事務所ビルで、外気処理用の空調機の運転を1日13時間から12時間に縮めた試算では、その空調機に関する電力消費量が年間97.3千kWhから89.8千kWhになり、約8%の削減でした。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">外気冷房の試算もあります。延床面積5,000㎡の事務所ビルで冬の60日間に実施した想定では、ビル全体の電力消費量が年間706千kWhから681千kWhへ約4%減る結果です。いずれも想定値を使った計算で、建物ごとの効果を保証するものではありません。同じ資料は、外気ガラリやダクトの大きさが足りないと外気冷房の効果が小さくなることも備考に挙げています。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">点検口と設置場所の確認</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">標準仕様書は、ダンパーが天井裏などの隠ぺい部分に設置される場合、点検口があることを確認するよう定めています。モーターダンパーは電動機と電源・信号の配線があるため、羽根だけでなく駆動部に手が届く位置かどうかも確認の対象です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">外気の量が多すぎる、冬に冷たい風が入るといった症状があるときは、次の内容を業者にお伝えください（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>症状が出る時間帯（空調の起動直後、夜間の停止中、終日など）</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>ダンパーがある系統（外気・還気・排気）と点検口の位置</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>中央監視装置や操作盤に出ている警報、開度の表示</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>最近、制御の設定やフィルターを変えたかどうか</span></li>
          </ul>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">火災のときに閉じる装置は<Link href="/guide/fire-damper/" className="text-[#1E40AF] underline">防火ダンパーとは</Link>、ダクトの先の吹出口は<Link href="/guide/diffuser/" className="text-[#1E40AF] underline">制気口とは</Link>、風量を自動で保つ装置は<Link href="/guide/vav-cav/" className="text-[#1E40AF] underline">CAV・VAVとは</Link>、外気を処理する空調機は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>に掲載しています。OA・RAなどの記号は<Link href="/guide/air-symbols/" className="text-[#1E40AF] underline">SA・RA・OA・EAの意味</Link>で確認できます。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
