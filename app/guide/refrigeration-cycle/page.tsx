import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "空調機メーカー・ヒートポンプ・蓄熱センターの公式ページ";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/refrigeration-cycle/" },
  title: "冷凍サイクルとは｜圧縮・凝縮・膨張・蒸発の4工程とエアコンの冷房・暖房の違い",
  description: "冷凍サイクルは、冷媒を圧縮・凝縮・膨張・蒸発の順に循環させ、熱を運ぶ仕組みです。4工程の圧力と状態の変化、冷房と暖房の違い、p-h線図の見方を、メーカー等の公式ページをもとに整理しました。",
};

const faqs = [
  {
    "q": "圧縮と凝縮は何が違いますか？",
    "a": "圧縮は、圧縮機で冷媒ガスの圧力と温度を上げる工程で、冷媒は気体のままです。凝縮は、圧力の高い冷媒ガスが熱を放出して液体に変わる工程で、熱交換器（凝縮器）で起こります。圧縮は電動機などの動力を使い、凝縮は外気や室内の空気に熱を渡します。"
  },
  {
    "q": "冷凍サイクルの4工程を簡単に説明すると、どうなりますか？",
    "a": "圧縮で冷媒ガスを高温・高圧にし、凝縮で熱を放出して液体に戻し、膨張で圧力を下げ、蒸発で周囲の熱を奪って気体にします。蒸発した冷媒は再び圧縮機へ戻ります。"
  },
  {
    "q": "なぜ冷媒の圧力を変えるのですか？",
    "a": "圧力によって、液体が蒸発する温度が変わるためです。圧力を下げた冷媒は低い温度で蒸発して熱を奪い、圧力を上げた冷媒は高い温度で凝縮して熱を放出できます。この圧力差をつくる部品が圧縮機です。"
  },
  {
    "q": "冷凍サイクルとヒートポンプは違うものですか？",
    "a": "冷媒を循環させて熱を運ぶ仕組みは共通です。ヒートポンプは、空気や水、地面の中の熱を集めて冷暖房や給湯に活用する技術を指します（ヒートポンプ・蓄熱センター）。"
  },
  {
    "q": "冷媒が漏れると、冷凍サイクルはどうなりますか？",
    "a": "熱を運ぶ冷媒が減るため、冷え方や暖まり方に影響します。冷媒は運転で消費されるものではないので、不足している場合は漏れを疑い、補充の前に点検をご依頼ください。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF・2027年1月1日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "トレイン・ジャパン「冷凍サイクルとは」",
    "url": "https://jp.trane.com/ja/wp/hvac/refrigeration_cycle.html"
  },
  {
    "label": "トレイン・ジャパン「冷凍サイクルとp-h線図」",
    "url": "https://jp.trane.com/ja/wp/hvac/p-h_chart.html"
  },
  {
    "label": "ダイキン工業「ヒートポンプ」（空気の技術）",
    "url": "https://www.daikin.co.jp/air/technology/our-technology/heatpump"
  },
  {
    "label": "ヒートポンプ・蓄熱センター「ヒートポンプについて」",
    "url": "https://www.hptcj.or.jp/about/heatpump/"
  },
  {
    "label": "ダイキン工業 セントラル空調・産業用プロセス冷却「用語集」",
    "url": "https://www.ac.daikin.co.jp/central/feature/dictionary"
  }
];

export default function RefrigerationCyclePage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "冷凍サイクル" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">冷凍サイクルとは｜4つの工程と冷房・暖房の違い</h1>
        <UpdatedNote checked="2027-01-01" label="国土交通省の公式資料（メーカー等の公式ページは2026年12月16日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">冷凍サイクルは、冷媒に「圧縮」「凝縮」「膨張」「蒸発」の4つの工程を繰り返させ、熱をある場所から別の場所へ運ぶ仕組みです。エアコンのほか、冷蔵庫や冷凍庫、ビルの冷凍機にも使われています。</p>
          <p className="text-gray-800 leading-relaxed mt-3">冷房のときは、室内で冷媒が蒸発して空気の熱を奪い、屋外で凝縮してその熱を放出します。冷たさをつくり出すのではなく、室内の熱を屋外へ移しています。</p>
        </div>

        <DataTable
          caption="冷凍サイクルの4工程（冷房運転の例）"
          head={["工程", "冷媒の状態", "圧力", "熱の動き", "主な部品"]}
          rows={[
            ["1. 圧縮", "気体のまま高温・高圧になる", "上がる", "圧縮機の動力が加わる", "圧縮機"],
            ["2. 凝縮", "気体から液体へ", "高いまま", "冷媒から外気へ熱を放出する", "室外機の熱交換器（凝縮器）"],
            ["3. 膨張", "高圧の液体の圧力が下がる", "下がる", "—", "膨張弁"],
            ["4. 蒸発", "液体から気体へ", "低いまま", "室内の空気から冷媒へ熱が移る", "室内機の熱交換器（蒸発器）"],
          ]}
          note="トレイン・ジャパン「冷凍サイクルとは」「冷凍サイクルとp-h線図」の説明をもとに、当サイトが表に整理しました。圧力は工程の前後で変わるかどうかを示しています。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">蒸発と凝縮で熱が動く理由</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">液体は、蒸発するときに周囲から熱を奪います。アルコールで腕を拭くと冷たく感じるのは、アルコールが体温で蒸発し、肌の熱を奪うためです。エアコンは密閉した配管の中で冷媒に同じ変化を起こし、気体になった冷媒を液体に戻して繰り返し使います。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">液体に戻すときに必要になるのが、圧力の操作です。水は圧力が低い富士山の頂上では約88℃で沸騰し、圧力鍋の中では沸点が100℃より高くなります。冷媒も同じように、圧力を変えることで蒸発や凝縮の温度を変えられます。</p>
        </section>
        <DataTable
          caption="冷房と暖房での熱交換器の役割"
          head={["運転", "室内機の熱交換器", "室外機の熱交換器", "熱の移動"]}
          rows={[
            ["冷房", "蒸発器（空気の熱を奪う）", "凝縮器（外気へ熱を放出する）", "室内から室外へ"],
            ["暖房", "凝縮器（空気に熱を渡す）", "蒸発器（外気の熱を集める）", "室外から室内へ"],
            ["霜取り（除霜）", "一時的に冷房と同じ向き", "凝縮器として働き、付いた霜を溶かす", "室外機を内側から暖める"],
          ]}
          note="ダイキン工業「ヒートポンプ」と用語集（デフロスト運転）の説明をもとに当サイトが整理しました。用語集の説明は空冷ヒートポンプチラーについてのものです。霜取りの方式は機種によって異なります。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">冷房と暖房は四方弁で切り替える</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ヒートポンプの機器は、四方弁（4方弁）で冷媒の流れる向きを変え、蒸発器と凝縮器の役割を入れ替えます。暖房では外気が低温でも熱を集められ、ダイキン工業は−15℃の空気にも熱はあると説明しています。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">一方、外気温が低いときの暖房では、室外側の熱交換器に霜が付き、能力が下がります。霜を溶かす運転の間に暖房が止まるのは、冷凍サイクルの向きを一時的に変えるためです。</p>
        </section>
        <DataTable
          caption="業務用エアコンの部品と冷凍サイクルでの役割"
          head={["部品", "役割"]}
          rows={[
            ["圧縮機（屋外機）", "冷媒ガスを圧縮する。国の仕様ではロータリー圧縮機又はスクロール圧縮機で、密閉形"],
            ["熱交換器（屋外機）", "冷房では凝縮器、暖房では蒸発器として働く。フィン付きコイルと送風機などで構成する"],
            ["四方弁（屋外機）", "冷房と暖房を切り換える。仕様書では冷暖房切換弁と呼び、ガス圧式とされている"],
            ["熱交換器（屋内機）", "冷房では空気を冷やし、暖房では空気を暖める。フィン付きコイルで構成する"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」1.7.5「パッケージ形空気調和機」と1.3.1.6をもとに要約し、冷房・暖房での働きは上の表に合わせて当サイトが整理しました。同仕様書の構成は、冷房能力28kWを超える空冷式の機種が対象です。2027年1月1日確認。"
        />
        <DataTable
          caption="圧縮機の種類と冷媒ガスを圧縮する仕組み"
          head={["種類", "圧縮の仕組み", "使う機器（同仕様書の記載）"]}
          rows={[
            ["スクロール圧縮機", "旋回するスクロールと固定スクロールのすき間が減ることで圧縮する", "パッケージエアコン、空気熱源ヒートポンプユニット、水冷チリングユニット"],
            ["ロータリー圧縮機", "回転運動するピストンとシリンダーの組合せで圧縮する", "パッケージエアコン、空気熱源ヒートポンプユニット、水冷チリングユニット"],
            ["スクリュー圧縮機", "ねじ形のロータ同士のすき間が減ることで圧縮する", "空気熱源ヒートポンプユニット、水冷チリングユニット"],
            ["遠心圧縮機", "羽根車が回るときの遠心力で圧縮する", "遠心冷凍機（ターボ冷凍機）"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」1.3.1〜1.3.3、1.7.5をもとに要約。2027年1月1日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">エアコンと冷凍機の違い</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">業務用エアコン（パッケージ形空気調和機）は、屋外機と屋内機を冷媒管でつなぎ、屋内機のコイルで室内の空気を直接冷やしたり暖めたりします。ビルの冷凍機は、同じ冷凍サイクルで主に冷水をつくり、その冷水を空調機などへ送る点が異なります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国の標準仕様書では、空気熱源ヒートポンプユニットの冷凍能力を、冷水の入口12℃・出口7℃、外気35℃（湿球温度24℃）の条件で示すとしています。暖房側の加熱能力は、温水の入口40℃・出口45℃、外気7℃（湿球温度6℃）の条件です。冷水と温水をつくる機器なので、能力も水の温度で決められています（2027年1月1日確認）。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">電気1に対して運べる熱</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷凍サイクルを使う機器は、電気を熱に変えるのではなく、主に熱を運ぶために電気を使います。ヒートポンプ・蓄熱センターによると、現在のヒートポンプは1の電気エネルギーで3〜7倍の熱エネルギーを生み出します。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">消費した動力に対する冷凍能力の比を成績係数（COP）といい、数値が高いほど効率が高いことを表します。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">p-h線図（モリエル線図）で見る冷凍サイクル</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">p-h線図は、縦軸に圧力、横軸に比エンタルピー（冷媒1kg当たりのエネルギー）をとったグラフです。冷凍サイクルを描くと、4つの工程を1周する形になります。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>蒸発：圧力がほぼ一定のまま、熱を受け取って右へ進む</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>圧縮：圧力が上がり、右上へ進む</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>凝縮：圧力がほぼ一定のまま、熱を放出して左へ進む</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>膨張：圧力が下がり、下へ進む</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷媒ごとに特性が違うため、線図も冷媒ごとに用意されています。設計や、運転状態の判断に使われます。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">冷媒ガスの分類とGWPの一覧は<Link href="/guide/refrigerant-types/" className="text-[#1E40AF] underline">冷媒ガスの種類</Link>、R410Aからの切り替えは<Link href="/guide/r32/" className="text-[#1E40AF] underline">R32冷媒とは</Link>、冷媒が減ったときの症状は<Link href="/guide/gas-leak/" className="text-[#1E40AF] underline">業務用エアコンのガス漏れ</Link>、効率の指標は<Link href="/guide/apf-cop/" className="text-[#1E40AF] underline">APFとCOPの違い</Link>、暖房中の除霜は<Link href="/guide/defrost/" className="text-[#1E40AF] underline">業務用エアコンの霜取り運転とは</Link>、圧縮機の代わりに熱で冷媒を循環させる方式は<Link href="/guide/absorption-chiller/" className="text-[#1E40AF] underline">吸収式冷凍機とは</Link>でご説明しています。冷えた熱交換器で水分を取る働きは<Link href="/guide/dehumidification/" className="text-[#1E40AF] underline">エアコンの除湿の仕組み</Link>で取り上げています。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
