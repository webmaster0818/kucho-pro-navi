import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-17";
const SRC_LABEL = "国土交通省・農林水産省・気象庁・自治体の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/lightning/" },
  title: "エアコンの落雷対策｜故障の原因になる雷サージと業務用の備え・落雷後の確認",
  description: "落雷によるエアコンの故障は、電源線や通信線から入る雷サージが主な原因です。雷が近づく前の対応、分電盤に付ける避雷器（SPD）の設置場所と電圧防護レベルの例、落雷の後の確認手順、保険の確認点を整理しました。",
};

const faqs = [
  {
    "q": "落雷証明書は気象庁で発行してもらえますか？",
    "a": "気象庁は、落雷証明と罹災証明を発行していません。発行できるのは、気象官署で雷を観測した記録と、雷注意報の発表状況についての証明です。落雷証明書は、民間の気象会社に有料で発行しているところがあります。保険会社によって求める書類が異なるため、申請の前に保険会社へ確認してください（気象庁・2027年1月1日確認）。"
  },
  {
    "q": "雷が鳴ったらエアコンを止めたほうがよいですか？",
    "a": "運転を止めるだけでは、電源線がつながっているため雷サージの影響は残ります。雷が近づく前に専用のブレーカーを切る方法もありますが、雷が鳴っている間は感電のおそれがあるため分電盤に触れないでください。気象庁は、木造の建物の中では、すべての電気器具や天井・壁から1m以上離れるとさらに安全だと案内しています（2027年1月1日確認）。業務用の機種は、電源を切った後の再開に予熱の時間が必要なことがあるため、取扱説明書を確認してください。"
  },
  {
    "q": "落雷による故障は保険の対象になりますか？",
    "a": "契約の内容によります。火災保険には落雷による損害を補償するものがありますが、エアコンが建物と設備のどちらに含まれるか、テナントの設備が対象かは契約ごとに異なります。保険証券と保険会社で確認してください。"
  },
  {
    "q": "雷ガード付きの電源タップはエアコンにも使えますか？",
    "a": "業務用エアコンのように電源線を直接つなぐ機種には使えません。分電盤に付ける避雷器を検討します。"
  },
  {
    "q": "アースをつないでいれば落雷でも安心ですか？",
    "a": "アース（接地）は感電や火災を防ぐために必要ですが、それだけで雷サージを防げるわけではありません。避雷器は、接地と組み合わせることで雷の電流を地面へ逃がします。"
  }
];

const sources = [
  {
    "label": "気象庁「気象証明・鑑定について」よくお寄せいただくご質問（2027年1月1日確認）",
    "url": "https://www.jma.go.jp/jma/kishou/shinsei/shoumei/shoumei-faq.html"
  },
  {
    "label": "気象庁「気象証明・鑑定について」手数料について（2027年1月1日確認）",
    "url": "https://www.jma.go.jp/jma/kishou/shinsei/shoumei/shoumei4.html"
  },
  {
    "label": "気象庁「雷の観測と統計」（2027年1月1日確認）",
    "url": "https://www.jma.go.jp/jma/kishou/know/toppuu/thunder1-1.html"
  },
  {
    "label": "国土交通省「建築保全業務共通仕様書 令和5年版」（PDF・2027年1月1日確認）",
    "url": "https://www.mlit.go.jp/gobuild/content/001707660.pdf"
  },
  {
    "label": "国土交通省「雷害対策設計施工要領（案）」平成31年3月（PDF）",
    "url": "https://www.mlit.go.jp/tec/it/denki/gijyutukijyun/H3103raigai_sekkeisekou.pdf"
  },
  {
    "label": "農林水産省 水管理制御システム 資料「第9章 雷害対策」（PDF）",
    "url": "https://www.maff.go.jp/j/nousin//seko/kyotu_siyosyo/kikaisisin/attach/pdf/mizukanri-22.pdf"
  },
  {
    "label": "気象庁「雷から身を守るには」",
    "url": "https://www.jma.go.jp/jma/kishou/know/toppuu/thunder4-3.html"
  },
  {
    "label": "合志市「日頃からの備え ～雷対策編～」",
    "url": "https://www.city.koshi.lg.jp/bousai/kiji00324756/index.html"
  },
  {
    "label": "兵庫県「雷から命や機器を守るために！」（県民だより兵庫2025年10月号）",
    "url": "https://web.pref.hyogo.lg.jp/kk03/dayori2510/pickup1.html"
  }
];

export default function LightningPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "エアコンの落雷対策" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">エアコンの落雷対策｜雷サージの備えと落雷後の確認</h1>
        <UpdatedNote checked="2027-01-01" label="気象庁・国土交通省の公式資料（その他の資料は2026年12月17日）" />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">落雷でエアコンが故障する主な原因は、雷サージです。雷サージは、雷の影響で電線などに瞬間的に生じる高い電圧や大きな電流のことで、建物に直接落ちなくても、電源線や通信線を伝って基板などを壊すことがあります。</p>
          <p className="text-gray-800 leading-relaxed mt-3">プラグのある機器は、雷が近づく前にコンセントから抜く方法が勧められています。業務用エアコンは電源が端子に直接つながっている機種が多く、抜くことができません。分電盤に避雷器（SPD）を付け、落雷の後に動作を点検する備えが中心になります。</p>
        </div>

        <DataTable
          caption="雷が近づいてから落雷後までの対応"
          head={["時期", "対応", "理由・注意"]}
          rows={[
            ["雷が近づく前", "気象庁の雷ナウキャストで、1時間先までの雷の活動度を確認する", "早めに営業や作業の判断をするため"],
            ["雷が近づく前", "パソコンなどプラグのある機器を抜く。LANケーブルや電話線も抜く", "電源線だけでなく通信線からも雷サージが入るため"],
            ["雷が鳴っている間", "電源やプラグ、室外機、分電盤に触れない", "感電のおそれがあるため"],
            ["雷が鳴っている間", "屋上や屋外での室外機の作業を中止し、建物の中に入る", "高い所や開けた場所は人に落雷しやすいため"],
            ["雷が去った後", "異音・焦げたにおい・エラー表示の有無を確かめてから運転する", "損傷したまま運転を続けないため"],
          ]}
          note="合志市（熊本県）「日頃からの備え ～雷対策編～」と気象庁「雷から身を守るには」をもとに、室外機・分電盤に関する部分と落雷後の確認は当サイトが補いました。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">雷サージはどこから入るか</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">室外機は屋外にあり、電源線のほか、室内機との連絡配線や集中管理の通信線につながっています。電源側だけに対策をしても、通信線から入った雷サージで基板が壊れることがあります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の雷害対策設計施工要領は、電源と通信の両方の設備を、接続用の導体または避雷器（SPD）を介してつなぎ、機器の間の電位差を小さくする考え方を示しています。同要領は国の防災情報通信設備などを対象にしたものですが、電源と通信をまとめて考える点は、店舗や事務所でも参考になります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">兵庫県の広報紙に掲載された避雷器メーカーへの取材では、雷による国内の年間被害額は約3,000億円ともいわれ、その大半が雷サージによるものと説明されています。</p>
        </section>
        <DataTable
          caption="電源用の避雷器（SPD）を置く場所と電圧防護レベルの例"
          head={["置く場所の例", "試験の種類", "電圧防護レベルの例"]}
          rows={[
            ["電力の引込口・主分電盤", "クラスⅠ、クラスⅡ", "4.0kV"],
            ["分電盤・壁や床のコンセント", "クラスⅡ、クラスⅢ", "2.5kV"],
            ["壁や床のコンセント・機器の近く", "クラスⅡ、クラスⅢ", "1.5kV"],
          ]}
          note="農林水産省の水管理制御システムに関する資料「第9章 雷害対策」の表9.2-1より。電圧防護レベルは、避雷器が雷の電圧をどこまで抑えるかを示す値です。配電の電圧や場所によって変わるため、機種の選定は電気工事業者に依頼してください。2026年12月17日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">避雷器を付けるときに業者へ確認すること</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>エアコンの電源が、避雷器を付ける分電盤から分かれているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>集中管理や遠隔監視の通信線にも対策が必要か</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>避雷器が故障したときに、電源から切り離す装置（分離器）が組み合わされているか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>接続する電線をできるだけ短くできる位置に付けられるか</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>交換の目安と、動作したことを示す表示の見方</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">分離器の組み合わせと、接続する電線を短くすることは、国土交通省の要領にも記載があります。避雷器は被害を減らすための装置で、直撃を含むすべての落雷から機器を守れるものではありません。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">高さ20mを超える建物には、建築基準法により避雷設備の設置が必要です。ただし、避雷針などの設備は建物と人を守るためのもので、エアコンの基板を雷サージから守るには別の対策が必要です。</p>
        </section>
        <DataTable
          caption="避雷器（SPD）の点検の内容と周期"
          head={["点検する箇所", "内容", "周期"]}
          rows={[
            ["SPD本体", "変色、損傷の有無と、表示を確かめる", "1年ごと"],
            ["SPD分離器", "表示を確かめる。表示機能がないものは導通を確かめる", "1年ごと"],
            ["分電盤の漏電遮断器", "テストボタンで動作を確かめる", "1年ごと"],
            ["回路の絶縁抵抗", "絶縁抵抗を測り、良否を確かめる", "1年ごと"],
          ]}
          note="国土交通省「建築保全業務共通仕様書 令和5年版」表3.2.2（分電盤・開閉器箱・照明制御盤）をもとに要約。国の施設の保全業務で使われる仕様書で、点検は電気工事業者などに依頼します。2027年1月1日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">落雷の後にエアコンが動かないとき</h2>
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed mb-3">
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>分電盤のブレーカーが落ちていないかを見る。落ちている場合は入れ直さず、業者に絶縁の点検を依頼する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>リモコンのエラー番号、止まった日時、同じ時間に故障したほかの機器を記録する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>焦げたにおいや異音があれば、ブレーカーを切ったままにして修理を依頼する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>修理業者に、落雷の後から動かないことを伝え、原因の所見を書面に残してもらえるか相談する</span></li>
            <li className="flex items-start gap-2"><span className="text-[#1E40AF] mt-0.5">•</span><span>修理の前に、保険会社へ連絡して必要な写真と書類を確認する</span></li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">国土交通省の要領は、落雷の影響を受けたときに臨時の点検を行うこと、点検の結果を記録することを求めています。避雷器を付けている場合は、エアコンとあわせて避雷器の状態も点検します。番号の調べ方は<Link href="/guide/error-code/" className="text-[#1E40AF] underline">業務用エアコンのエラーコード</Link>、室外機だけが止まっている場合は<Link href="/guide/outdoor-unit-not-running/" className="text-[#1E40AF] underline">室外機が動かないとき</Link>、依頼先は<Link href="/guide/repair/" className="text-[#1E40AF] underline">修理業者の選び方</Link>、台風への備えは<Link href="/guide/outdoor-unit-typhoon/" className="text-[#1E40AF] underline">室外機の台風対策</Link>に掲載しています。</p>
        </section>

        <DataTable
          caption="保険の請求で雷の記録が必要なとき"
          head={["書類・記録", "気象庁での扱い", "入手先・手数料"]}
          rows={[
            ["落雷証明書", "発行していない", "民間の気象会社に、有料で発行しているところがある"],
            ["雷の観測記録の証明", "気象官署での雷の観測記録を証明する", "最寄りの気象台。証明書1通は用紙5枚まで書面申請5,300円、電子申請5,200円"],
            ["雷注意報の発表状況の証明", "気象官署が発表した注意報の状況を証明する", "同上"],
            ["ホームページの観測記録", "気象台と日付を指定して確認できる", "無料で閲覧できる。印刷したもので足りる保険会社もある"],
          ]}
          note="気象庁「気象証明・鑑定について」をもとに要約。雷を観測していない日や、雷注意報を発表していない日は証明書を発行できません。証明書の発行は通常2〜3週間程度です。2027年1月1日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">雷の多い季節と地域</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">気象庁の平年値（1991〜2020年）では、1年間に雷を観測した日数は、東北から北陸にかけての日本海沿岸で多く、金沢の45.1日が最多です。夏だけでなく冬にも雷が多いためです。月別では、宇都宮のような内陸部は夏に、金沢のような日本海側は冬に多くなります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">避雷器の点検時期を決めるときは、内陸部なら夏の前、日本海側なら冬の前も候補になります。金沢と宇都宮の値は、観測が自動化される前の記録から求めた参考値です（気象庁「雷の観測と統計」、2027年1月1日確認）。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
