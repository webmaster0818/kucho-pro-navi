import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import { DataTable, Faqs, Sources, UpdatedNote } from "@/components/MakerParts";

const CHECKED = "2026-12-16";
const SRC_LABEL = "国土交通省・厚生労働省・ダイキン工業の公式資料";

export const metadata: Metadata = {
  alternates: { canonical: "/guide/drain/" },
  title: "ドレンとは｜エアコンのドレン水・配管・ドレンパンの役割と勾配1/100の基準",
  description: "空調のドレンとは、冷房中に室内機の内部で発生する結露水のことです。ドレンパン・配管・ポンプ・トラップの役割、勾配1/100以上や間接排水の基準、点検の頻度を国土交通省などの公式資料で整理しました。",
};

const faqs = [
  {
    "q": "ドレン配管の勾配はどのくらい必要ですか？",
    "a": "国土交通省の公共建築工事標準仕様書（機械設備工事編）では、原則として1/100以上です。5mの横引きなら5cm以上の高低差になります。機種ごとの条件は、メーカーの据付説明書をご確認ください。"
  },
  {
    "q": "ドレン配管を汚水の排水管に直接つないでもよいですか？",
    "a": "標準仕様書では、空気調和用機器の排水を間接排水としています。排水管の先端と水受けの間に空間を設け、排水の逆流や臭気が機器へ及びにくい形にします。"
  },
  {
    "q": "ドレンパンはどのくらいの頻度で点検しますか？",
    "a": "建築物衛生法の対象となる建物では、空気調和設備内の排水受けについて、使用開始時と、使用期間中は1か月以内ごとに1回、汚れと閉塞の状況を点検します。ダイキン工業は、ドレンポンプとドレンパンについて、年に1回程度の専門業者による点検・清掃を案内しています。"
  },
  {
    "q": "ドレンポンプが付いていれば、配管の勾配は不要ですか？",
    "a": "不要になるとは限りません。ポンプは水を高い位置へ押し上げる部品で、その先の横引き配管には通常、勾配が要ります。勾配なしで施工できる専用の配管接続キットを用意した機種もあるため、据付説明書でご確認ください。"
  }
];

const sources = [
  {
    "label": "国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」（PDF）",
    "url": "https://www.mlit.go.jp/gobuild/content/001967513.pdf"
  },
  {
    "label": "ダイキン工業「業務用エアコンの水漏れ原因とは？応急処置から予防法まで解説」",
    "url": "https://www.ac.daikin.co.jp/customercenter/useful/article/55"
  },
  {
    "label": "ダイキン工業「天井埋込カセット形 S-ラウンドフロータイプ」（ファンコイルユニット）",
    "url": "https://www.ac.daikin.co.jp/central/fancoil/ceil_cassette"
  },
  {
    "label": "厚生労働省「建築物環境衛生管理基準について」",
    "url": "https://www.mhlw.go.jp/bunya/kenkou/seikatsu-eisei10/"
  },
  {
    "label": "環境省「環境物品等の調達の推進に関する基本方針」令和8年2月（PDF）",
    "url": "https://www.env.go.jp/content/000387322.pdf"
  }
];

export default function DrainPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "ガイド" }, { label: "ドレン" }]} />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">ドレンとは｜エアコンのドレン水と配管・ポンプの役割</h1>
        <UpdatedNote checked={CHECKED} label={SRC_LABEL} />
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <p className="text-gray-800 leading-relaxed">空調でいうドレンは、エアコンの内部で発生する結露水（ドレン水）のことです。冷房では室内の湿った空気が冷やされて水滴になり、ドレンパンという皿で受けて、ドレン配管やドレンホースで外部へ排出します。</p>
          <p className="text-gray-800 leading-relaxed mt-3">水が自然に流れるよう、国土交通省の標準仕様書は、ドレン管の勾配を原則として1/100以上としています。1mの配管で1cm以上の高低差が目安になります。</p>
        </div>

        <DataTable
          caption="ドレンに関する部品の名称と役割"
          head={["名称", "役割", "不具合が起きたとき"]}
          rows={[
            ["ドレンパン", "室内機の内部で結露水を受ける皿", "破損や汚れ、室内機の傾きで水があふれる"],
            ["ドレンホース・ドレン配管", "受けた水を外部へ流す", "ゴミやホコリで詰まると、ドレンパンから水があふれる"],
            ["ドレンポンプ（ドレンアップ）", "ドレン水を圧送して排水する", "経年劣化で排水できなくなる"],
            ["ドレントラップ（空調機用トラップ）", "管の途中に水をため、送風機の圧力による空気の出入りを防ぐ", "水がたまっていないと、空気が通り抜ける"],
          ]}
          note="ドレンパン・ドレンホース・ドレンポンプはダイキン工業の解説、トラップは国土交通省の標準仕様書の規定をもとに、当サイトが整理しました。2026年12月16日確認。"
        />
        <DataTable
          caption="ドレン配管の主な基準"
          head={["項目", "基準"]}
          rows={[
            ["勾配", "原則として1/100以上"],
            ["排水の方法", "空気調和用機器の排水は間接排水"],
            ["間接排水の空間", "あふれ縁から排水管径の2倍以上"],
            ["空調機用トラップ", "送風機の全静圧以上の落差をとる（ユニット形・パッケージ形・マルチパッケージ形などの空気調和機）"],
            ["排水管接続口", "ユニット形空気調和機は呼び径32以上、コンパクト形は25以上、ファンコイルユニットは20以上"],
            ["ドレンに使う管の例", "配管用炭素鋼鋼管（白管）、リサイクル硬質ポリ塩化ビニル発泡三層管（屋内用）、排水・通気用耐火二層管の一部"],
          ]}
          note="国土交通省「公共建築工事標準仕様書（機械設備工事編）令和7年版（修補版）」の排水配管・勾配・ドレンパンの各項による。公共建築の工事に適用される仕様で、機種ごとの条件は据付説明書をご確認ください。2026年12月16日確認。"
        />
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">勾配から必要な高低差を計算する</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">1/100の勾配では、横引きの長さ（cm）を100で割った値が、最低限必要な高低差です。3mなら3cm、8mなら8cm、12mなら12cmになります（当サイトの計算）。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">天井裏で排水先までの距離が長い場合、この高低差を確保できるかどうかで、室内機の位置やドレンポンプの要否が変わります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">ドレンアップが必要になる場面</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">室内機より高い位置に排水管がある場合や、天井裏で下り勾配を取れない場合は、ドレンポンプで水を押し上げます。この仕組みをドレンアップと呼びます。押し上げられる高さには機種ごとの上限があり、ポンプが標準装備か別売かも機種によって異なります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">ダイキン工業のファンコイルユニット（天井埋込カセット形）には、内蔵のドレンポンプの圧力を使い、勾配を気にせずに配管できる別売の接続キットがあります。従来より口径の小さい銅配管を使う方式で、立上げの高さなどの制約は据付説明書で定められています。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">ドレントラップの落差を静圧に合わせる理由</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">空調機の内部は、送風機の運転で外より圧力が高く、又は低くなります。トラップにたまる水の落差が小さいと、圧力に負けて空気が出入りし、ドレンパンの水がうまく流れないことがあります。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">標準仕様書が落差を「送風機の全静圧以上」とするのは、この圧力に水の高さで対抗するためと考えられます。水柱1mmは約9.8Paなので、全静圧300Paなら約31mmに相当します（当サイトの換算）。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">蒸気配管でいうドレンとの違い</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">蒸気を使う暖房や給湯の設備では、蒸気が熱を放出して水に戻ったもの（凝縮水）をドレンと呼びます。エアコンのドレン水は室内の空気に含まれる水分が結露したもので、発生する仕組みが異なります。蒸気設備のドレンは、回収して再利用する場合があります。</p>
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">関連するガイド</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">室内機から水が落ちているときの対処は<Link href="/guide/water-leak/" className="text-[#1E40AF] underline">業務用エアコンの水漏れ</Link>、においが出るときは<Link href="/guide/odor/" className="text-[#1E40AF] underline">業務用エアコンの臭いの原因</Link>、天井に付ける室内機の形は<Link href="/guide/type/" className="text-[#1E40AF] underline">業務用エアコンの種類比較</Link>、冷やす仕組みは<Link href="/guide/refrigeration-cycle/" className="text-[#1E40AF] underline">冷凍サイクルとは</Link>でご確認いただけます。結露水が出る理由と除湿の方式は<Link href="/guide/dehumidification/" className="text-[#1E40AF] underline">エアコンの除湿の仕組み</Link>をご覧ください。</p>
        </section>

        <Faqs faqs={faqs} />

        <Sources sources={sources} checked={CHECKED} label={SRC_LABEL} />
      </main>
      <SiteFooter />
    </>
  );
}
