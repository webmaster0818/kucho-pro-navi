import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "環境省・福岡市の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/continuous-operation/" },
  title: "業務用エアコンはつけっぱなしにするべきか｜公的資料にある運転時間と起動・停止の見直し方",
  description:
    "業務用エアコンをつけっぱなしにするか、こまめに止めるかについて、環境省の事業者向け説明資料（案）と福岡市の省エネ資料をもとに整理しました。無人の時間帯と場所は止める、起動・停止の時刻を利用実態に合わせる、停止の頻度が多すぎると機器に負担がかかる、という3点が公的資料の考え方です。",
};

const faqs = [
  {
    q: "昼休みや短い外出のたびに止めた方がよいですか？",
    a: "何分以上いなければ止めるべきかという目安は、今回確認した環境省と福岡市の資料には載っていません。環境省の資料は、停止の頻度が多すぎると起動と停止のくり返しで機器に負担がかかるとしています。短い不在のたびに止めるかどうかは、機器の取扱説明書や保守業者の説明で確認してください。",
  },
  {
    q: "夜間や休日もつけっぱなしにしている場合、何から見直せばよいですか？",
    a: "まず、実際に空調が動いている時間と、人がいる時間を書き出します。環境省の資料は、平日と休日でスケジュールを分け、休日は停止または短時間の運転にする例を挙げています。福岡市の資料によると、電気室など機械を冷やすための目安室温は、事務室など人を冷やすための目安室温と異なります。",
  },
  {
    q: "朝の運転開始を遅らせると、始業時に暑くなりませんか？",
    a: "環境省の資料は、起動を遅らせすぎないよう、快適性や室内空気質（CO₂濃度など）への影響を確かめることを留意事項にしています。室温が目標に達する実際の時刻を記録し、少しずつ起動時刻を調整する方法が現実的です。",
  },
  {
    q: "止め忘れを防ぐ方法はありますか？",
    a: "福岡市の資料は、出口へのチェックリストの掲示、センサーによる自動停止、カードキーとの連動、巡回による確認を例に挙げています。会議室や休憩室など、使用時間外に止め忘れやすい場所から始めると効果を確かめやすくなります。",
  },
];

const sources = [
  {
    label:
      "環境省「環境配慮契約のチェックリスト説明資料（案）－事業者向け－」（令和8年度環境配慮契約法基本方針検討会 第2回 参考資料1-3・令和8年11月24日）（PDF）",
    url: "https://www.env.go.jp/content/000443169.pdf",
  },
  {
    label: "環境省「令和８年度環境配慮契約法基本方針検討会（第２回）」議事次第・資料",
    url: "https://www.env.go.jp/council/35hairyo-keiyaku/y350-r8-02_00033.html",
  },
  {
    label: "福岡市「『空調の省エネ』編（その１）」（PDF）",
    url: "https://www.city.fukuoka.lg.jp/kankyo/j-suishin/hp/documents/kuchoshoene1.pdf",
  },
];

export default function ContinuousOperationPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "業務用エアコンのつけっぱなし" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          業務用エアコンはつけっぱなしにするべきか｜運転時間と起動・停止の見直し方
        </h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">
            環境省と福岡市の資料は、業務用の空調を一日中つけっぱなしにすることを勧めていません。人のいない時間帯と場所は止め、運転を始める時刻と止める時刻を、建物の使い方に合わせて決めることを省エネの基本としています。
          </p>
          <p className="text-gray-800 leading-relaxed mt-3">
            ただし環境省の資料は、停止の頻度が多すぎると、起動と停止のくり返しで機器に負担がかかると注意しています。短い不在のたびに止めるのではなく、「どの時間帯に、どの部屋を止めるか」をルールとして決めるのが公的資料の考え方です。何分以上の不在なら止めるという数値の目安は、確認した資料には載っていません。
          </p>
        </div>

        <DataTable
          caption="運転時間の見直しについて環境省の資料が挙げる3項目"
          head={["項目", "内容", "注意点"]}
          rows={[
            [
              "起動時刻の適正化",
              "不要な早朝・始業前の運転を減らす。起動時のピーク電力と突入負荷を抑えることも目的に含む",
              "起動を遅らせすぎないよう、快適性と室内空気質（CO₂濃度など）を確かめる",
            ],
            [
              "週間・年間のスケジュール運転",
              "曜日・季節・長期休暇ごとに運転計画を決める。平日と休日を分け、休日は停止または短時間の運転にする",
              "祝日の変更や年度の切り替えのときに設定を更新し忘れない",
            ],
            [
              "起動・停止の最適化（運転時間の短縮）",
              "早朝・夜間・無人の時間帯の不要な運転をやめ、過剰な連続運転をなくす",
              "停止の頻度が多すぎると、起動と停止のくり返しで機器に負担がかかる",
            ],
          ]}
          note="環境省「環境配慮契約のチェックリスト説明資料（案）－事業者向け－」の 5.2〜5.4 をもとに当サイトが要約しました。資料は検討会の案として公開されたものです。2026年12月17日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">止めてよい時間帯と場所の例</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            福岡市の資料は、業務他部門のエネルギー消費のうち29%が空調で使われているとして（エネルギー白書2019を一部加工）、場所・設定温度・運転時間の3つの面から見直すことを勧めています。運転を始める時刻と止める時刻については、次の例を挙げています。
          </p>
        </section>
        <DataTable
          caption="福岡市の資料にある見直しの例"
          head={["見直す点", "例", "資料の補足"]}
          rows={[
            ["止める場所", "使用時間外の会議室・休憩室・宴会場、人のいない事務所", "止め忘れが起こりやすいため、止める仕組みを作る"],
            ["運転開始を遅くする", "朝の涼しい外気を使えるとき、始業前で人数が少ないとき（運転台数を減らす）", "—"],
            ["運転停止を早くする", "定時後で人数が少ないとき（運転台数を減らす）", "空調を止めた後も、しばらく効果が残る"],
            ["設定温度", "室温を測って設定温度を柔軟に変える", "設定温度を1℃緩めると空調機のエネルギー使用量を約10%削減"],
          ]}
          note="福岡市「『空調の省エネ』編（その１）」をもとに当サイトが表にしました。削減率は資料の表示で、実際の効果は建物と使い方によって異なります。2026年12月17日確認。"
        />

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">店舗・事務所で見直す手順</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            環境省の資料は、見直しの前に、実際に空調が動いている時間と、室内が目標の状態になる時刻を把握すること、見直した後は室内環境とエネルギー使用量を合わせて確かめることを求めています。当サイトでは、次の順に記録を取ると、運転時間を決めやすいと考えています。
          </p>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>部屋ごとに、空調の入・切の時刻と、人がいる時間帯を1〜2週間書き出す</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>朝の運転開始から室温が落ち着くまでの時間を、季節ごとに測る</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>平日・休日・長期休暇ごとの運転のルールを決め、リモコンやタイマーに設定する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>変更の内容と理由を記録し、前後の電気の使用量を比べる</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            環境省の資料は、自動で起動時刻を決める制御を使う場合、専門の技術者による検証と調整が望ましいとしています。複数の室内機をまとめて動かしている場合は、部屋ごとに止められるかを先に確かめる必要があります。
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            使っていない区画を止める考え方は
            <Link href="/guide/zoning/" className="text-[#1E40AF] underline">空調のゾーニングとは</Link>
            、始業前に外気を入れない制御は
            <Link href="/guide/motor-damper/" className="text-[#1E40AF] underline">モーターダンパーの解説</Link>
            、設定温度の基準は
            <Link href="/guide/set-temperature/" className="text-[#1E40AF] underline">業務用エアコンの設定温度</Link>
            、タイマーやスケジュールをまとめて管理する機器は
            <Link href="/guide/central-control/" className="text-[#1E40AF] underline">集中管理の解説</Link>
            、電気代の計算は
            <Link href="/guide/electricity-cost/" className="text-[#1E40AF] underline">業務用エアコンの電気代</Link>
            で取り上げています。
          </p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
