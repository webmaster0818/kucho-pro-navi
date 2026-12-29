import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-29";
const SRC_LABEL = "国土交通省の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/fan-coil-unit/" },
  title: "ファンコイルユニット（FCU）とは｜エアコン・エアハンとの違い・種類と図面の記号・点検の頻度",
  description: "ファンコイルユニット（FCU）は、冷水や温水を使って室内の空気を冷やす・温める小型の空調機です。エアハンドリングユニットや業務用エアコンとの違い、床置形・天井吊形・カセット形などの種類と図面の記号、形ごとの能力と風量、フィルター清掃と点検の頻度を公式資料で整理しました。",
};

const faqs = [
  {
    q: "図面の「FCU」は何の記号ですか？",
    a: "国土交通省の標準図では、FCUはファンコイルユニットを表します。パッケージ形空気調和機はACP、ルームエアコンはACRです。図面では、FRH（床置の露出・横形）やCK-2（2方向吹出のカセット形）などの形式記号、形番、水量（L/min）をあわせて示します。",
  },
  {
    q: "ファンコイルユニットとエアコンの違いは何ですか？",
    a: "熱を運ぶものと熱源が違います。ファンコイルユニットは、チラーなどの熱源機器でつくった冷水や温水を使います。業務用エアコンは、室外機と室内機の間を循環する冷媒を使います。",
  },
  {
    q: "ファンコイルユニットだけで換気はできますか？",
    a: "ファンコイルユニット方式の弱点は外気の処理とされ、外気処理専用のエアハンドリングユニットで外気を処理して各室へ送る方式があります（ダイキン工業の用語集）。換気設備が別に設けられているかを、建物の管理者にご確認ください。",
  },
  {
    q: "冷房と暖房はいつでも切り替えられますか？",
    a: "配管の方式によります。ダイキン工業は、冷水用と温水用のコイルを備えた4管式を、冷暖フリーに対応した空調として案内しています。冷水と温水を同じ配管で切り替える建物では、切り替えの時期を建物の管理者にご確認ください。",
  },
  {
    q: "フィルターはどのくらいの頻度で清掃しますか？",
    a: "環境省の基本方針に示された庁舎管理の対策例では、ファンコイルのエアフィルターの清掃は月1回以上、冷温水フィンコイルの清掃は年2回以上です。使用環境に合わせて調整します。",
  },
];

const sources = [
  { label: "ダイキン工業 セントラル空調・産業用プロセス冷却「用語集」※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/feature/dictionary" },
  { label: "ダイキン工業「ファンコイルユニット一覧」※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/fancoil" },
  { label: "ダイキン工業「天井埋込カセット形 S-ラウンドフロータイプ」（ファンコイルユニット）※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/fancoil/ceil_cassette" },
  { label: "ダイキン工業「エアハンドリングユニット一覧」※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/handling" },
  { label: "ダイキン工業「セントラル空調とは？」※2026年12月15日確認", url: "https://www.ac.daikin.co.jp/central/feature/about" },
  { label: "環境省「環境物品等の調達の推進に関する基本方針」令和8年2月（PDF）※2026年12月15日確認", url: "https://www.env.go.jp/content/000387322.pdf" },
  { label: "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001967513.pdf" },
  { label: "国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001888832.pdf" },
  { label: "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF）", url: "https://www.mlit.go.jp/gobuild/content/001707660.pdf" },
];

export default function FanCoilUnitPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "ファンコイルユニット" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">ファンコイルユニット（FCU）とは｜エアコンとの違いと形の種類</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">ファンコイルユニット（FCU）は、空気熱交換器・小形送風機・エアフィルターをケーシングに納めた空調機です。熱源機器から送られてくる冷水や温水を使い、室内の空気を冷やす・温める役割を持ちます。</p>
          <p className="text-gray-800 leading-relaxed mt-3">ホテルの客室や、病院・事務所ビルの小部屋などに設置されます（ダイキン工業の用語集）。業務用エアコンとの主な違いは、熱を運ぶものが冷媒ではなく冷温水であることと、建物側にチラーなどの熱源機器が必要なことです。</p>
        </div>

        <DataTable
          caption="ファンコイルユニット・エアハンドリングユニット・業務用エアコンの違い"
          head={["比較項目", "ファンコイルユニット", "エアハンドリングユニット", "業務用エアコン（個別空調）"]}
          rows={[
            ["熱を運ぶもの", "冷水・温水", "冷水・温水（冷媒を使う直膨式もある）", "冷媒"],
            ["熱源", "チラー・冷凍機・ボイラーなど", "チラー・冷凍機・ボイラーなど", "室外機"],
            ["設置場所", "天井裏や室内", "機械室など（天井ビルトイン形は天井内）", "室内機は室内や天井、室外機は屋外"],
            ["ダクト", "使わない方式が代表的（ダクト接続形もある）", "使う", "形によって使う"],
            ["湿度・清浄度", "ダクト方式に比べて弱いとされる", "加湿器やフィルターを組み込める", "機種による"],
          ]}
          note="ダイキン工業の用語集、「セントラル空調とは？」、ファンコイルユニットとエアハンドリングユニットの製品ページをもとに当サイトが整理しました。2026年12月15日確認。"
        />

        <section className="mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-3">ファンコイルユニットの種類｜床置形・天井吊形・ローボイ形・カセット形</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の公共建築工事標準仕様書は、ファンコイルユニットを床置形・天井吊形・ローボイ形・カセット形に分けています。このうち床置形・天井吊形・ローボイ形には、本体が室内に見える露出形と、壁や天井の内側に納める隠ぺい形があります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">露出形とカセット形は、エアフィルターを本体に備えます。隠ぺい形は、吹出口・吸込口・エアフィルターを付けるかどうかを工事ごとの仕様書で決めます。隠ぺい形を清掃・更新するときは、フィルターの有無と位置を竣工図でご確認ください。</p>
        </section>
        <DataTable
          caption="図面で使うファンコイルユニットの記号"
          head={["形", "記号"]}
          rows={[
            ["床置・露出・立形（直吹）", "FRV（J）"],
            ["床置・露出・横形", "FRH"],
            ["床置・隠ぺい・横形", "FIH"],
            ["床置・露出・ローボイ形", "FRL"],
            ["床置・隠ぺい・ローボイ形", "FIL"],
            ["天井吊・露出形", "CR"],
            ["天井吊・隠ぺい形（片ダクト形）", "CIS"],
            ["天井吊・隠ぺい形（両ダクト形）", "CID"],
            ["カセット形（1方向吹出形）", "CK-1"],
            ["カセット形（2方向吹出形）", "CK-2"],
          ]}
          note="国土交通省「公共建築設備工事標準図（機械設備工事編）令和7年版」の形式記号のうち、対応機器にファンコイルユニットを含むものを当サイトが抜き出しました。大温度差に対応する仕様は「-HT」、低温送水に対応する仕様は「-L」を付けます。同じ標準図では、3方向・4方向吹出のカセット形と壁掛形の対応機器に、ファンコイルユニットは含まれていません。メーカーの製品には4方向吹出の形もあり、記号は図面の凡例もあわせてご確認ください。2026年12月29日確認。"
        />

        <DataTable
          caption="ファンコイルユニットの形と能力（ダイキン工業の例）"
          head={["形", "冷房全熱能力", "処理風量"]}
          rows={[
            ["天井埋込カセット形（S-ラウンドフロータイプ）", "3.70〜9.31kW", "15〜34㎥/分"],
            ["天井埋込カセット形（1方向・2方向吹出形）", "1.92〜12.07kW", "6.1〜32㎥/分"],
            ["天井埋込形", "1.88〜12.07kW", "6.1〜32㎥/分"],
            ["大型4方吹カセット形", "8.72〜31.67kW", "30〜100㎥/分"],
            ["大型ファンコイルユニット", "10.4〜62.78kW", "27〜205㎥/分"],
            ["天井吊形・床置形・床置埋込形（2026年11月受注開始）", "1.96〜9.31kW", "6.1〜34.0㎥/分"],
          ]}
          note="ダイキン工業「ファンコイルユニット一覧」の掲載値による。2026年12月15日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">ファンコイルユニット方式の特徴</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダイキン工業の用語集は、ファンコイルユニット方式を、ダクトを使わず水で熱を運ぶ全水方式の代表的なシステムと説明しています。小中規模の建物での採用が多く、大規模な建物では窓際（ペリメーター系統）や小部屋などで使われます。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>エアハンドリングユニットのような機械室やダクトのスペースが不要です。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>湿度の制御や空気の清浄度の確保は、ダクト方式に比べて弱いとされています。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>外気の処理を補うため、外気処理専用のエアハンドリングユニットと組み合わせるダクト併用方式があります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>接続する配管は、冷温水配管とドレン配管です。</span></li>
          </ul>
        </section>

        <DataTable
          caption="ファンコイルユニットの手入れの頻度"
          head={["手入れ", "頻度の例"]}
          rows={[
            ["エアフィルターの清掃", "月1回以上"],
            ["冷温水フィンコイルの清掃", "年2回以上"],
            ["還気・吹出口の障害物の撤去", "随時（常駐管理の場合）"],
          ]}
          note="環境省「環境物品等の調達の推進に関する基本方針」令和8年2月の別表2「庁舎管理・利用に係る省エネルギー対策例」による。国等の庁舎管理の例で、実際の頻度は使用環境と取扱説明書に合わせて決めます。2026年12月15日確認。"
        />

        <DataTable
          caption="ファンコイルユニットの点検の内容と時期"
          head={["点検する部分", "月1回の点検", "冷房・暖房を始める前の点検（年各1回）"]}
          rows={[
            ["本体・送風機", "異常音・異常振動の有無", "腐食や固定ボルトの緩み、羽根車の汚れと回転バランス、電動機の絶縁抵抗"],
            ["熱交換器（コイル）", "―", "コイルの破損・腐食、フィンの汚れと目詰まり"],
            ["排水受け（ドレンパン）・排水", "排水に支障がないこと、排水受けの汚れ・さび・腐食", "汚れ・さび・腐食、排水の詰まり（冷房を始める前だけ）"],
            ["エアフィルター", "―", "ろ材の汚れ・損傷、枠の変形・腐食"],
            ["電装部品・弁類", "―", "配線の損傷・過熱、端子の緩み、風量切替の作動、弁とエア抜き弁の状態"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」の表4.3.2（月1回）と表4.4.5（運転期間の開始前）を当サイトが要約しました。国の庁舎の保全に使う基準で、民間の建物では管理者と保守会社の契約内容によります。月1回の点検には、ほかに汚れの状況の確認があります。排水受けは、必要に応じて清掃も行います。2026年12月29日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">更新するときの確認事項</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ファンコイルユニットだけを交換するか、個別空調に切り替えるかで、工事の範囲が変わります。次の点を設計者や施工業者にご確認ください（当サイトの整理）。</p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>既存の冷温水配管・ドレン配管の状態と、継続して使えるかどうか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>チラーなど熱源機器の残りの使用予定年数</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷水の出入口の温度差。ダイキンの天井埋込カセット形には、標準の温度差5℃のほか、7℃対応の低水量形と10℃対応の大温度差形（いずれも受注生産品）があります。</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>冷房と暖房を部屋ごとに選ぶ必要があるか。冷水と温水の配管を別に持つ4管式に対応する機種もあります。</span></li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連する設備のガイド</h2>
          <p className="text-sm text-gray-600 leading-relaxed">熱源を含む全体の仕組みは<Link href="/guide/central-hvac/" className="text-[#1E40AF] underline">セントラル空調とは</Link>、ダクトで空気を送る空調機は<Link href="/guide/air-handling-unit/" className="text-[#1E40AF] underline">エアハンドリングユニットとは</Link>、外気の処理は<Link href="/guide/outdoor-air-unit/" className="text-[#1E40AF] underline">外調機とは</Link>、個別空調の方式は<Link href="/guide/building-multi/" className="text-[#1E40AF] underline">ビル用マルチエアコンとは</Link>、フィルターの手入れは<Link href="/guide/filter-cleaning/" className="text-[#1E40AF] underline">業務用エアコンのフィルター掃除</Link>でご説明しています。結露水を流す配管は<Link href="/guide/drain/" className="text-[#1E40AF] underline">ドレンとは</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
