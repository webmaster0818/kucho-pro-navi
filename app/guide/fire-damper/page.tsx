import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-29";
const SRC_LABEL = "国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/fire-damper/" },
  title: "防火ダンパー（FD）とは｜防煙ダンパー（SD）との違い・設置が必要な場所と点検口の基準",
  description: "防火ダンパーは、火災の熱や煙を受けて自動で閉じ、ダクトを通じた延焼を防ぐ装置です。建築基準法施行令第112条で必要になる場所、防煙ダンパーとの違い、図面の記号（FD・SD・SFD・HFD）、鋼板1.5mmや点検口45cmの基準を整理しました。",
};

const faqs = [
  {
    "q": "防火ダンパーはどこに必要ですか？",
    "a": "換気、暖房又は冷房の設備の風道が準耐火構造の防火区画を貫通する部分か、これに近接する部分です（建築基準法施行令第112条第21項）。国土交通大臣が防火上支障がないと認めて指定する場合は除かれます。個別の建物で必要かどうかは、設計者又は建築主事・指定確認検査機関にご確認ください。"
  },
  {
    "q": "防火ダンパーと防煙ダンパーの違いは何ですか？",
    "a": "閉じるきっかけが違います。国土交通省の標準仕様書では、防火ダンパーは温度ヒューズと連動し、防煙ダンパーは煙感知器と連動して自動的に閉鎖します。両方の機能を備えたものが防火防煙ダンパーです。"
  },
  {
    "q": "図面の「FD」「SFD」は何の記号ですか？",
    "a": "国土交通省の標準図では、FDが防火ダンパー、SFDが防火防煙ダンパーです。SDは防煙ダンパー、HFDは排煙ダクトに接続する防火ダンパーを表します。"
  },
  {
    "q": "温度ヒューズは何度で作動しますか？",
    "a": "排煙ダクトに取り付ける防火ダンパーは、標準仕様書で作動温度を280℃としています。一般の空調・換気ダクトに使う製品の作動温度は、製品の銘板や仕様書でご確認ください。"
  },
  {
    "q": "エアコンの入れ替えで、防火ダンパーも確認が必要ですか？",
    "a": "ダクトを使う機種の入れ替えで、防火区画を貫通するダクトの位置や経路を変える場合は確認が必要です。既存のダンパーの位置、点検口の有無、作動の状態を、工事の前に施工業者へお伝えください。"
  }
];

const sources = [
  {
    "label": "e-Gov法令検索「建築基準法施行令」（第112条第21項）※2026年12月16日確認",
    "url": "https://laws.e-gov.go.jp/law/325CO0000000338"
  },
  {
    "label": "国土交通省「防火区画を貫通する風道に設ける防火設備の構造方法を定める件」（昭和48年建設省告示第2565号・PDF）",
    "url": "https://www.mlit.go.jp/notice/noticedata/pdf/201703/00006617.pdf"
  },
  {
    "label": "国土交通省「防火区画を貫通する風道に防火設備を設ける方法を定める件」（平成12年建設省告示第1376号・PDF）",
    "url": "https://www.mlit.go.jp/notice/noticedata/pdf/201703/00006458.pdf"
  },
  {
    "label": "国土交通省「ダンパーを設けないことにつき防火上支障がないと認める場合」（昭和49年建設省告示第1579号・PDF）",
    "url": "https://www.mlit.go.jp/notice/noticedata/pdf/201703/00006618.pdf"
  },
  {
    "label": "国土交通省告示第221号（令和6年3月25日・告示第2565号などの一部改正・PDF）",
    "url": "https://www.mlit.go.jp/common/001737777.pdf"
  },
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001888832.pdf"
  },
  {
    "label": "国土交通省「建築設備設計基準 令和9年版」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/002049379.pdf"
  }
];

export default function FireDamperPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "防火ダンパー" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">防火ダンパーとは｜必要な場所と防煙ダンパーとの違い</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">防火ダンパーは、空調や換気のダクトの中に設け、火災のときに自動で羽根を閉じて、ダクトを通じた火炎の広がりを防ぐ装置です。温度ヒューズと連動して閉じる形が基本で、煙感知器と連動して閉じるものは防煙ダンパーと呼びます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">設置が必要になる代表的な場所は、換気・暖房・冷房の風道（ダクト）が、建築基準法の準耐火構造の防火区画を貫通する部分、又はその近くです（建築基準法施行令第112条第21項）。</p>
        </div>

        <DataTable
          caption="ダクトに設けるダンパーの種類と閉じるきっかけ"
          head={["種類", "作動のきっかけ", "主な役割"]}
          rows={[
            ["防火ダンパー", "温度ヒューズと連動して自動的に閉鎖", "火災の熱を受けてダクトを閉じる"],
            ["防煙ダンパー", "煙感知器と連動して自動的に閉鎖。復帰は遠隔（電気式）", "煙がダクトを通じて広がるのを防ぐ"],
            ["防火防煙ダンパー", "防火・防煙の両方の機構", "熱と煙の両方に対応する"],
            ["ピストンダンパー", "消火ガスと連動するピストンレリーザーで閉鎖", "ガス消火のときにダクトを閉じる"],
            ["風量調節ダンパー", "開度表示付きハンドルによる手動", "通常の運転で風量を調整する（防火用ではない）"],
            ["逆流防止ダンパー", "ウエイトの補助と逆気流で閉鎖", "空気の逆流を防ぐ（防火用ではない）"],
          ]}
          note="作動のきっかけは国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」第3編1.15.6〜1.15.11による。役割は同仕様書をもとに当サイトが整理しました。2026年12月29日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">防煙ダンパーとは｜煙感知器と連動して閉じる防火ダンパー</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の標準仕様書は、防煙ダンパーを「煙感知器と連動する防火ダンパー」としています。羽根とケーシングの材質は防火ダンパーと同じで、違うのは閉じるきっかけです。温度ヒューズだけの防火ダンパーは、ダクトの中が熱くなるまで閉じません。防煙ダンパーは、煙感知器が煙を検知すると閉じます。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">作動後の戻し方も仕様で決まっています。標準仕様書は、防煙ダンパーの復帰を電気式の遠隔復帰としています。</p>
        </section>
        <DataTable
          caption="煙感知器との連動が必要になる場合"
          head={["告示の区分", "ダクトの条件", "求められる構造"]}
          rows={[
            ["第一号", "防火区画を貫通し、2つ以上の階に煙が流れるおそれがある", "煙感知器と連動する鉄製の防火ダンパー"],
            ["第二号", "地階又は3階以上に居室がある準耐火構造などの建築物で、複数の階に換気口がある同じ系統のダクトが、換気口のある階のすぐ上の床を貫通する", "第一号と同じ構造"],
            ["第三号", "上の2つにあたらない", "煙感知器と連動する形のほか、温度ヒューズと連動する形も使える"],
          ]}
          note="昭和48年建設省告示第2565号（令和6年国土交通省告示第221号による改正を含む）を当サイトが要約しました。第一号・第二号は、避難上及び防火上支障がないと認められる場合が除かれます。対象になる防火区画は、施行令の条項で細かく指定されています。2026年12月29日確認。"
        />
        <DataTable
          caption="図面でのダンパーの記号（FD・SD・SFD・HFDなど）"
          head={["記号", "ダンパーの種類"]}
          rows={[
            ["FD", "防火ダンパー"],
            ["SD", "防煙ダンパー"],
            ["SFD", "防火防煙ダンパー"],
            ["HFD", "排煙ダクトに接続する防火ダンパー"],
            ["SMD", "排煙ダンパー"],
            ["PD", "ピストンダンパー"],
            ["VD", "風量調節ダンパー"],
            ["CD", "逆流防止ダンパー"],
            ["MD", "モーターダンパー"],
          ]}
          note="国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」の図示記号による。民間の図面やメーカーのカタログでは記号が異なる場合があるため、図面の凡例もご確認ください。2026年12月29日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">建築基準法施行令が求める2つの性能</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">施行令第112条第21項は、防火区画を貫通する風道に設ける防火設備について、次の2つの要件を定めています。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>火災により煙が発生した場合、又は火災により温度が急激に上昇した場合に、自動的に閉鎖すること</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>閉鎖した場合に、防火上支障のない遮煙性能を有すること</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">使えるのは、国土交通大臣が定めた構造方法によるものか、大臣の認定を受けたものです。複数の階にわたって煙が流出するおそれがある経路などでは、煙感知器と連動する構造が求められます（昭和48年建設省告示第2565号）。階をまたぐダクトは、熱で閉じる形だけでは足りない場合があるため、設計者への確認が要ります。</p>
        </section>
        <DataTable
          caption="防火ダンパーの取り付けと構造の基準"
          head={["項目", "基準", "根拠"]}
          rows={[
            ["取り付け先", "主要構造部に堅固に取り付ける", "平成12年建設省告示第1376号"],
            ["区画とダンパーの間のダクト", "厚さ1.5mm以上の鉄板でつくるか、鉄網モルタル塗などの不燃材料で被覆する", "平成12年建設省告示第1376号"],
            ["点検口", "天井・壁等に、一辺45cm以上で保守点検が容易なものを設ける", "平成12年建設省告示第1376号"],
            ["検査口", "開閉と作動状態を確認できるものを設ける", "平成12年建設省告示第1376号"],
            ["遮煙性能の試験", "漏気量の測定値がすべて毎分1㎡当たり5㎥以下で合格", "昭和48年建設省告示第2565号 別記"],
            ["ケーシングと羽根", "厚さ1.5mm以上の鋼板", "公共建築工事標準仕様書 1.15.7"],
            ["排煙ダクト用の温度ヒューズ", "作動温度280℃", "公共建築工事標準仕様書 1.15.7"],
          ]}
          note="告示は国土交通省が掲載するPDFの記載によります。告示第2565号のPDFは平成12年改正までの内容で、その後も令和6年国土交通省告示第221号などで改正されています。標準仕様書は公共建築の工事に適用されます。設計では最新の条文をご確認ください。2026年12月29日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">ダンパーを設けなくてよい場合</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">すべてのダクトの貫通部に必要なわけではありません。昭和49年建設省告示第1579号は、防火上支障がないとしてダンパーを省ける場合を指定しています。例えば、換気専用のダクトスペースに貫通する換気の風道は、鉄板の厚さ0.8mm以上、ダクトスペース内で2m以上の立上り、貫通部の断面積250㎠以下などの条件をすべて満たす場合が対象です。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">条件は設備の種類ごとに細かく分かれています。現場の判断だけで省略せず、設計者と審査機関への確認が必要です。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">点検と工事での確認事項</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の建築設備設計基準は、防火ダンパーと防煙ダンパーを、床上やシャフト内の露出部分など、保守点検しやすい部分に設けるものとしています。標準仕様書は、火災時に脱落しないよう防火区画の壁又は床に固定し、施工後に作動の確認を行うことを求めています。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>天井内にある場合、ダンパーの近くに点検口があるか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>点検口をふさぐ位置に、室内機や照明、棚を新しく置いていないか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>厨房の排気など、油やほこりが付きやすい系統で羽根の動きが確認されているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>改修でダクトを移設した後、作動の確認記録が残っているか</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">上の4点は当サイトが整理した確認項目です。温度ヒューズや羽根には触れず、点検は専門業者にご依頼ください。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連する設備のガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダクトの種類と圧力の区分は<Link href="/guide/hvac-duct/" className="text-[#1E40AF] underline">ダクトとは</Link>、吹出口や風量調節ダンパーは<Link href="/guide/diffuser/" className="text-[#1E40AF] underline">制気口とは</Link>、工事に必要な許可は<Link href="/guide/hvac-construction/" className="text-[#1E40AF] underline">空調設備工事とは</Link>、厨房向けの室内機は<Link href="/guide/type/kitchen/" className="text-[#1E40AF] underline">厨房用の業務用エアコン</Link>に掲載しています。空調の制御で動くダンパーは<Link href="/guide/motor-damper/" className="text-[#1E40AF] underline">モーターダンパーとは</Link>でご確認ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
