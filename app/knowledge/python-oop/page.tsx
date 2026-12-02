import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Pythonのオブジェクト指向入門｜クラス・継承・カプセル化・ポリモーフィズムを実行結果で確かめる【2026年】";
const DESCRIPTION =
  "Pythonのオブジェクト指向を、公式チュートリアル9章とPEPをもとに整理し、当サイトで実行したサンプルコードと出力でご説明します。クラス、継承とsuper()、@property、名前マングリング、dataclass、ABC、Protocolの動作と導入バージョンを確認できます。";
const URL = "/knowledge/python-oop/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "env", label: "実行環境と確かめ方（当サイト実行）" },
  { id: "class", label: "クラスと__init__：クラス変数とインスタンス変数" },
  { id: "inherit", label: "継承とsuper()：メソッド解決順序（MRO）" },
  { id: "encapsulation", label: "カプセル化：_の慣例・@property・名前マングリング" },
  { id: "polymorphism", label: "ポリモーフィズム：ダックタイピングとProtocol" },
  { id: "abc", label: "抽象基底クラス（ABC）" },
  { id: "special", label: "特殊メソッド__repr__・__eq__とdataclass" },
  { id: "version", label: "機能ごとの導入バージョン（当サイト整理）" },
  { id: "career", label: "転職・技術面接との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";
const pre = "bg-slate-900 text-slate-100 text-xs leading-5 rounded-lg p-4 overflow-x-auto mb-2";
const outLabel = "text-xs text-slate-500 mb-1";

const versionRows = [
  { feature: "引数なしの super()", ver: "3.0", src: "PEP 3135（What's New In Python 3.0）" },
  { feature: "abc モジュール（ABCMeta・abstractmethod）", ver: "2.6／3.0", src: "PEP 3119（What's New in Python 2.6）" },
  { feature: "abc.ABC（継承するだけで抽象基底クラスを作れる補助クラス）", ver: "3.4", src: "abc モジュールのドキュメント" },
  { feature: "dataclasses（@dataclass）", ver: "3.7", src: "PEP 557、What's New In Python 3.7" },
  { feature: "typing.Protocol・@runtime_checkable", ver: "3.8", src: "PEP 544、typing モジュールのドキュメント" },
  { feature: "@dataclass の slots・kw_only・match_args 引数", ver: "3.10", src: "dataclasses モジュールのドキュメント" },
  { feature: "match 文（構造的パターンマッチ）", ver: "3.10", src: "PEP 634、What's New In Python 3.10" },
  { feature: "typing.Self", ver: "3.11", src: "PEP 673、What's New In Python 3.11" },
];

const faqs = [
  {
    q: "Pythonはオブジェクト指向の言語ですか？",
    a: "Pythonの公式チュートリアル9章「クラス」では、クラスはデータと機能を組み合わせる方法として説明され、継承（多重継承を含む）、メソッドのオーバーライド、基底クラスのメソッドの呼び出しが標準の機能として提供されています。一方で、クラスを使わずに関数だけで書くこともできます。当サイトでは、Pythonを「オブジェクト指向の書き方を選べる言語」と整理しています。",
  },
  {
    q: "Pythonにprivate（非公開）の変数はありますか？",
    a: "ありません。公式チュートリアル（日本語版）の9.6節には「オブジェクトの中からしかアクセス出来ない \"プライベート\" インスタンス変数は、 Python にはありません」と書かれています。先頭にアンダースコアを1つ付けた名前（_spam）を非公開のAPIとして扱う慣習と、アンダースコア2つ（__spam）で名前を _クラス名__spam に置き換える名前マングリングがあるだけで、当サイトの実行でも _Token__secret という名前で値を読み書きできました。",
  },
  {
    q: "super()は何をしていますか？",
    a: "メソッド解決順序（MRO）で次にあたるクラスのメソッドを呼び出します。親クラスを1つ持つクラスでは親クラスのメソッドを呼ぶ形になりますが、多重継承では必ずしも直接の親とは限りません。当サイトの実行例では、Child(Left, Right) の MRO は Child→Left→Right→Base→object で、Left の中の super().hello() は Right の hello() を呼んでいました。引数なしの super() は Python 3.0 で導入されました（PEP 3135）。",
  },
  {
    q: "dataclassと普通のクラスはどう使い分けますか？",
    a: "主にデータを保持するクラスは、@dataclass を使うと __init__()・__repr__()・__eq__() が自動で生成されます（dataclasses のドキュメントによる）。当サイトの実行でも、Skill(\"Python\", 5) を print すると Skill(name='Python', years=5, tags=[]) と表示され、同じ値の2つのインスタンスは == で True になりました。検証などの処理が多いクラスは、通常のクラスで書くほうが読みやすい場合があります。dataclasses は Python 3.7 以降で使えます。",
  },
  {
    q: "古いPython（3.9など）でも本記事のコードは動きますか？",
    a: "本記事のサンプルコードは、当サイトの作業環境の Python 3.9.6（macOS 付属）で実行し、出力を掲載しています。ただし typing.Self（3.11以降）、@dataclass(slots=True)（3.10以降）、match 文（3.10以降）は 3.9.6 では使えないことを実行して確認しました。なお、Python開発者ガイドでは 3.9 のサポートは2025年10月31日に終了しています。業務では、サポート中のバージョンをご利用ください。",
  },
];

const codeS1 = `class Engineer:
    company = "Example株式会社"  # クラス変数（全インスタンスで共有）

    def __init__(self, name, years):
        self.name = name        # インスタンス変数
        self.years = years

    def introduce(self):
        return f"{self.name}（経験{self.years}年）"


a = Engineer("社員A", 12)
b = Engineer("社員B", 8)
print(a.introduce())
print(b.introduce())
print(a.company, b.company)
print(type(a).__name__, isinstance(a, Engineer))`;
const outS1 = `社員A（経験12年）
社員B（経験8年）
Example株式会社 Example株式会社
Engineer True`;
const codeS10 = `class Team:
    members = []          # クラス変数にリストを置いた誤り

    def add(self, name):
        self.members.append(name)


a, b = Team(), Team()
a.add("社員A")
b.add("社員B")
print(a.members, b.members, a.members is b.members)`;
const outS10 = `['社員A', '社員B'] ['社員A', '社員B'] True`;
const codeS2 = `class Employee:
    def __init__(self, name):
        self.name = name

    def role(self):
        return "社員"

    def describe(self):
        return f"{self.name}：{self.role()}"


class Engineer(Employee):
    def __init__(self, name, language):
        super().__init__(name)      # 親クラスの __init__ を呼ぶ
        self.language = language

    def role(self):                 # オーバーライド
        return f"エンジニア（{self.language}）"


e = Engineer("社員A", "Python")
print(e.describe())
print(isinstance(e, Employee), issubclass(Engineer, Employee))
print(Engineer.__mro__)`;
const outS2 = `社員A：エンジニア（Python）
True True
(<class '__main__.Engineer'>, <class '__main__.Employee'>, <class 'object'>)`;
const codeS3 = `class Base:
    def hello(self):
        return ["Base"]

class Left(Base):
    def hello(self):
        return ["Left"] + super().hello()

class Right(Base):
    def hello(self):
        return ["Right"] + super().hello()

class Child(Left, Right):
    def hello(self):
        return ["Child"] + super().hello()

print([c.__name__ for c in Child.__mro__])
print(Child().hello())`;
const outS3 = `['Child', 'Left', 'Right', 'Base', 'object']
['Child', 'Left', 'Right', 'Base']`;
const codeS4 = `class Account:
    def __init__(self, balance):
        self._balance = 0
        self.balance = balance       # setter を通して検査する

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("残高は0以上にしてください")
        self._balance = value


acc = Account(1000)
print(acc.balance)
acc.balance = 500
print(acc.balance)
try:
    acc.balance = -1
except ValueError as e:
    print("ValueError:", e)
print(acc._balance)   # 慣例上の非公開だが、アクセス自体はできる`;
const outS4 = `1000
500
ValueError: 残高は0以上にしてください
500`;
const codeS5 = `class Token:
    def __init__(self):
        self._hint = "単一アンダースコア"
        self.__secret = "二重アンダースコア"


t = Token()
print(sorted(vars(t)))
print(t._hint)
try:
    print(t.__secret)
except AttributeError as e:
    print("AttributeError:", e)
print(t._Token__secret)
t._Token__secret = "書き換え"
print(t._Token__secret)`;
const outS5 = `['_Token__secret', '_hint']
単一アンダースコア
AttributeError: 'Token' object has no attribute '__secret'
二重アンダースコア
書き換え`;
const codeS6 = `from typing import Protocol, runtime_checkable


@runtime_checkable
class Drawable(Protocol):
    def area(self) -> float: ...


class Square:                      # Drawable を継承していない
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side * self.side


class Circle:                      # Drawable を継承していない
    def __init__(self, r):
        self.r = r

    def area(self):
        return round(3.14159 * self.r * self.r, 2)


def total_area(shapes):
    return round(sum(s.area() for s in shapes), 2)  # 型を見ずに area() を呼ぶ


shapes = [Square(2), Circle(1)]
for s in shapes:
    print(type(s).__name__, s.area())
print(total_area(shapes))
print(isinstance(Square(2), Drawable), isinstance("text", Drawable))`;
const outS6 = `Square 4
Circle 3.14
7.14
True False`;
const codeS7 = `from abc import ABC, abstractmethod


class Notifier(ABC):
    @abstractmethod
    def send(self, message):
        ...


class MailNotifier(Notifier):
    def send(self, message):
        return f"メール送信: {message}"


class SlackNotifier(Notifier):
    pass   # send() を実装し忘れた


print(MailNotifier().send("テスト"))
for cls in (Notifier, SlackNotifier):
    try:
        cls()
    except TypeError as e:
        print("TypeError:", e)`;
const outS7 = `メール送信: テスト
TypeError: Can't instantiate abstract class Notifier with abstract method send
TypeError: Can't instantiate abstract class SlackNotifier with abstract method send`;
const codeS8 = `class PlainPoint:
    def __init__(self, x, y):
        self.x, self.y = x, y


class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Point(x={self.x!r}, y={self.y!r})"

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)


print(PlainPoint(1, 2))
print(PlainPoint(1, 2) == PlainPoint(1, 2))
print(Point(1, 2))
print(Point(1, 2) == Point(1, 2))
print(Point.__hash__)`;
const outS8 = `<__main__.PlainPoint object at 0x1028c70a0>
False
Point(x=1, y=2)
True
None`;
const codeS9 = `from dataclasses import dataclass, field, FrozenInstanceError


@dataclass
class Skill:
    name: str
    years: int = 0
    tags: list = field(default_factory=list)


@dataclass(frozen=True)
class Version:
    major: int
    minor: int


s = Skill("Python", 5)
print(s)
print(s == Skill("Python", 5))
s.tags.append("Django")
print(s, Skill("Go"))
v = Version(3, 9)
try:
    v.minor = 10
except FrozenInstanceError as e:
    print("FrozenInstanceError:", e)
print(hash(v) == hash(Version(3, 9)))`;
const outS9 = `Skill(name='Python', years=5, tags=[])
True
Skill(name='Python', years=5, tags=['Django']) Skill(name='Go', years=0, tags=[])
FrozenInstanceError: cannot assign to field 'minor'
True`;
const codeS11 = `import sys
print(sys.version.split()[0])
try:
    from typing import Self
    print("Self: 使用可")
except ImportError as e:
    print("ImportError:", e)
from dataclasses import dataclass
try:
    @dataclass(slots=True)
    class P:
        x: int
    print("slots=True: 使用可")
except TypeError as e:
    print("TypeError:", e)
try:
    compile("match 1:\\n    case 1:\\n        pass\\n", "<s>", "exec")
    print("match: 使用可")
except SyntaxError as e:
    print("SyntaxError:", e.msg)`;
const outS11 = `3.9.6
ImportError: cannot import name 'Self' from 'typing' (/Library/Developer/CommandLineTools/Library/Frameworks/Python3.framework/Versions/3.9/lib/python3.9/typing.py)
TypeError: dataclass() got an unexpected keyword argument 'slots'
SyntaxError: invalid syntax`;
const envLog = `$ which python3
/usr/bin/python3
$ python3 --version
Python 3.9.6
$ sw_vers -productVersion
26.5.2`;

export default function PythonOopPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <ArticleJsonLd title={TITLE} description={DESCRIPTION} url={URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "転職ナレッジ", href: "/knowledge/" },
          { name: "Pythonのオブジェクト指向" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Pythonのオブジェクト指向入門｜クラス・継承・カプセル化・ポリモーフィズムを実行結果で確かめる
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月2日 | 公式資料の確認日: 2026年12月2日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Pythonのオブジェクト指向の書き方</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Pythonでは、class 文でクラスを定義し、__init__() で属性を初期化し、class 子(親) の形で継承します。カプセル化は言語による強制ではなく、先頭の _ による慣習と @property で行います。ポリモーフィズムは、型を確かめずに同じ名前のメソッドを呼ぶダックタイピングが基本です。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・公式チュートリアルには「オブジェクトの中からしかアクセス出来ない &quot;プライベート&quot; インスタンス変数は、 Python にはありません」と書かれています</li>
              <li>・__secret のような名前は _Token__secret に置き換えられるだけで、当サイトの実行ではその名前で読み書きできました</li>
              <li>・データを保持するクラスは @dataclass（3.7以降）、実装を必須にしたいメソッドは abc.ABC と @abstractmethod、継承を求めない型の約束は typing.Protocol（3.8以降）で表せます</li>
              <li>・本記事のコードはすべて当サイトの Python 3.9.6 で実行し、出力をそのまま掲載しています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、Pythonでのオブジェクト指向の書き方を、公式チュートリアル9章「クラス」、言語リファレンスのデータモデル、dataclasses・abc・typing の各モジュールのドキュメント、PEP 8（命名規約）と関連するPEPをもとに整理しました。説明に使ったサンプルコードは当サイトで作成し、実際に実行した出力を掲載しています。Pythonという言語の概要とバージョンごとのサポート期限は<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>、Pythonを使う仕事への転職は<Link href="/skill/python/" className="text-blue-600 hover:underline">Pythonエンジニアの転職ガイド</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月2日"
          sources={[
            "Python ドキュメント「9. クラス」（チュートリアル・日本語版）",
            "Python ドキュメント「3. データモデル」",
            "Python ドキュメント dataclasses・abc・typing・組み込み関数",
            "PEP 8・PEP 557・PEP 544・PEP 3119・PEP 673",
            "当サイトでのサンプルコードの実行結果（Python 3.9.6）",
          ]}
        />

        <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10">
          <p className="font-bold text-slate-800 mb-3 text-sm">目次</p>
          <ol className="space-y-2 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-petrol hover:underline">{t.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="env" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">実行環境と確かめ方（当サイト実行）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事のサンプルコードは、当サイトの作業環境（macOS 26.5.2）に付属する python3 で、2026年12月2日に実行しました。各コードは1つのファイルとして保存し、python3 -I ファイル名 で実行しています。
          </p>
          <pre className={pre}><code>{envLog}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            Python 3.9.6 は、Python開発者ガイドの一覧でサポート終了（2025年10月31日）となっているバージョンです。本記事のコードは 3.9 でも動く書き方に限っており、3.10 以降の機能は<a href="#version" className="text-blue-600 hover:underline">導入バージョンの表</a>で区別しています。新しいバージョンでは、エラーメッセージの文言などが本記事の出力と異なる場合があります。
          </p>
        </section>

        <section id="class" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">クラスと__init__：クラス変数とインスタンス変数</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            公式チュートリアルでは、クラスが __init__() メソッドを定義している場合、インスタンスを作るときに自動で __init__() が呼び出されると説明されています。メソッドの最初の引数は慣習として self と書きます。チュートリアルには「これは単なる慣習であり、self という名前自体は Python にとって特別な意味を持ちません」とあり、PEP 8 も「インスタンスメソッドの最初の引数には常に self を使う」よう求めています。クラス名は CapWords（単語の先頭を大文字にしてつなげる形）、メソッド名とインスタンス変数は小文字とアンダースコアで書くのが PEP 8 の規約です。
          </p>
          <pre className={pre}><code>{codeS1}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS1}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            クラスの直下に書いた company は全インスタンスで共有されるクラス変数、self.name のように __init__() の中で代入したものはインスタンスごとのインスタンス変数です。チュートリアルでは、リストのような変更可能なオブジェクトをクラス変数にすると、すべてのインスタンスで1つのリストが共有されてしまう例が示されています。当サイトでも同じ形のコードで確かめました。
          </p>
          <pre className={pre}><code>{codeS10}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS10}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            a と b は別のインスタンスですが、members は同じリスト（a.members is b.members が True）でした。インスタンスごとに持たせる値は、__init__() の中で self.members = [] のように作ります。
          </p>
        </section>

        <section id="inherit" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">継承とsuper()：メソッド解決順序（MRO）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            継承は class 派生クラス名(基底クラス名): の形で書きます。チュートリアルでは、派生クラスは基底クラスのメソッドを上書き（オーバーライド）でき、「Python では、すべてのメソッドは事実上 virtual です」と説明されています。次の例では、親クラスの describe() が呼ぶ role() が、子クラスで上書きした role() に置き換わっています。
          </p>
          <pre className={pre}><code>{codeS2}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS2}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            __mro__ は、属性やメソッドを探す順番（メソッド解決順序）をタプルで返します。継承の関係は isinstance() と issubclass() で確かめられます。引数なしの super() は Python 3.0 で導入された書き方です（PEP 3135）。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">多重継承（ダイヤモンド継承）での super()</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            チュートリアルでは、多重継承の検索順序は、各クラスで指定した基底クラスの左から右への順序を保ち、各祖先クラスを一度だけたどるように動的に決まると説明されています。Left と Right が同じ Base を継承する形で確かめました。
          </p>
          <pre className={pre}><code>{codeS3}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS3}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            Base は1回だけ呼ばれ、Left の中の super().hello() は、Left の親の Base ではなく、MRO で次にある Right を呼んでいます。super() は「親クラスを呼ぶ」ものではなく「MRO で次のクラスを呼ぶ」ものと理解すると、多重継承の動きを説明しやすくなります。
          </p>
        </section>

        <section id="encapsulation" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">カプセル化：_の慣例・@property・名前マングリング</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Pythonには、JavaやC#のような private 修飾子はありません。公式チュートリアル（日本語版）9.6節「プライベート変数」の該当箇所は次のとおりです。
          </p>
          <blockquote className="border-l-4 border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 leading-relaxed mb-4">
            オブジェクトの中からしかアクセス出来ない &quot;プライベート&quot; インスタンス変数は、 Python にはありません。しかし、ほとんどの Python コードが従っている慣習があります。アンダースコアで始まる名前 (例えば _spam) は、 (関数であれメソッドであれデータメンバであれ) 非 public なAPIとして扱います。
            <span className="block text-xs text-slate-500 mt-2">出典：Python ドキュメント「9. クラス」9.6 プライベート変数（日本語版・2026年12月2日確認）</span>
          </blockquote>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ節の9.4「いろいろな注意点」にも「Python にはデータの隠蔽を強制する仕組みがなく、すべて規約に基づいています」と書かれています。そのため、値の検査や読み取り専用の属性が必要な場合は、組み込みの property を使い、属性へのアクセスをメソッド経由にします。
          </p>
          <pre className={pre}><code>{codeS4}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS4}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            acc.balance = -1 は setter で止まりましたが、最後の行のとおり _balance には外から直接アクセスできます。先頭の _ は「内部用」を示す慣習で、アクセスを禁止するものではありません。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">名前マングリング（__x）の実際の動作</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            チュートリアルでは、__spam のように先頭に2個以上・末尾に1個以下のアンダースコアを持つ名前は、_classname__spam に置き換えられると説明されています。目的はサブクラスで定義された名前との衝突を避けることで、「プライベートとされている変数にも、アクセスしたり値を変更したりすることはできます」とも書かれています。
          </p>
          <pre className={pre}><code>{codeS5}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS5}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            インスタンスの属性名は __secret ではなく _Token__secret として保存されており、t.__secret ではアクセスできませんが、t._Token__secret では読み書きできました。PEP 8 も、二重アンダースコアはサブクラス化を前提としたクラスで名前の衝突を避ける場合に限って使うよう勧めています。通常の非公開の属性には、アンダースコア1つを使うのが目安です。
          </p>
        </section>

        <section id="polymorphism" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ポリモーフィズム：ダックタイピングとProtocol</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Python の用語集では、ダックタイピングを「あるオブジェクトが正しいインターフェースを持っているかを決定するのにオブジェクトの型を見ないプログラミングスタイル」と説明しています。共通の親クラスがなくても、同じ名前のメソッドを持っていれば同じように扱えます。型チェッカーにこの約束を伝える方法として、Python 3.8 で typing.Protocol が追加されました（PEP 544。PEP では「構造的部分型（静的ダックタイピング）」と説明されています）。
          </p>
          <pre className={pre}><code>{codeS6}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS6}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            Square と Circle は Drawable を継承していませんが、total_area() は両方の area() を呼べました。@runtime_checkable を付けた Protocol は isinstance() でも判定でき、area() を持つ Square は True、持たない文字列は False でした。なお、typing のドキュメントによると、isinstance() による判定はメソッドが存在するかだけを確かめ、引数や戻り値の型までは確かめません。
          </p>
        </section>

        <section id="abc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">抽象基底クラス（ABC）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            子クラスに特定のメソッドの実装を必ず求めたい場合は、abc モジュールを使います。abc のドキュメントでは、抽象メソッドがすべてオーバーライドされていないクラスはインスタンス化できないと説明されています。abc モジュールは PEP 3119 で導入され、abc.ABC を継承するだけで抽象基底クラスを作れる書き方は Python 3.4 で追加されました。
          </p>
          <pre className={pre}><code>{codeS7}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS7}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            send() を実装し忘れた SlackNotifier は、インスタンスを作る時点で TypeError になりました。実装漏れを、メソッドを呼んだときではなく生成時に検出できる点が ABC の利点です。継承関係を必要とする場合は ABC、継承を求めずに形だけを約束したい場合は Protocol、と使い分けるのが当サイトの整理です。
          </p>
        </section>

        <section id="special" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">特殊メソッド__repr__・__eq__とdataclass</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            言語リファレンスのデータモデルでは、__repr__() は repr() で使われる「公式の」文字列表現で、可能であればオブジェクトを再作成できる Python の式に見える形にすべきとされています。また、ユーザー定義クラスの == は、何もしなければオブジェクトの同一性で比較されます。
          </p>
          <pre className={pre}><code>{codeS8}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行。0x から始まるアドレスは実行ごとに変わります）</p>
          <pre className={pre}><code>{outS8}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            __repr__() と __eq__() を定義していない PlainPoint は、アドレスを含む表示になり、同じ値でも == が False でした。最後の行の None は、データモデルに書かれている「__eq__() をオーバーライドし __hash__() を定義しないクラスは、__hash__() が暗黙に None になる」という規則の確認です。この場合、Point のインスタンスは辞書のキーや集合の要素に使えません。
          </p>
          <h3 className="font-bold text-slate-800 mt-6 mb-2">@dataclassで定型のメソッドを自動生成する</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Python 3.7 で追加された dataclasses（PEP 557）は、型注釈を付けたクラス変数から __init__()・__repr__()・__eq__() などを自動で生成します。公式チュートリアル9.7節でも、名前付きのデータ項目をまとめる用途には dataclasses を使うのが一般的と説明されています。
          </p>
          <pre className={pre}><code>{codeS9}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS9}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            自分で __repr__() や __eq__() を書かなくても、上の Point と同じ動作になりました。リストを既定値にする場合は field(default_factory=list) を使うと、インスタンスごとに別のリストが作られます（Skill(&quot;Go&quot;) の tags は空のままでした）。frozen=True を指定すると属性の変更が FrozenInstanceError になり、ハッシュ値も使えるようになります。
          </p>
        </section>

        <section id="version" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">機能ごとの導入バージョン（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            オブジェクト指向に関係する主な機能が、どのバージョンで入ったかを、PEP の Python-Version 欄、What&apos;s New、各モジュールのドキュメントの「Added in version」で確かめて整理しました。業務で古いバージョンの Python を使う場合の目安としてご覧ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>機能</th>
                  <th className={th}>導入されたバージョン</th>
                  <th className={th}>確認した資料</th>
                </tr>
              </thead>
              <tbody>
                {versionRows.map((r) => (
                  <tr key={r.feature}>
                    <td className={td}>{r.feature}</td>
                    <td className={td}>{r.ver}</td>
                    <td className={td}>{r.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：各PEPと docs.python.org（2026年12月2日確認・当サイト整理）。abc モジュールは PEP 3119 の Python-Version 欄が 3.0 で、What&apos;s New in Python 2.6 にも掲載されています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            表のうち 3.10 以降の機能が Python 3.9.6 で使えないことを、当サイトで実行して確かめました。
          </p>
          <pre className={pre}><code>{codeS11}</code></pre>
          <p className={outLabel}>実行結果（当サイト実行）</p>
          <pre className={pre}><code>{outS11}</code></pre>
          <p className="text-slate-600 leading-relaxed mt-4">
            いずれもエラーになりました。typing.Self（メソッドが自分のクラスのインスタンスを返すことを表す型注釈）を使う記事やサンプルを参考にする場合は、実行環境のバージョンを先にご確認ください。各バージョンのサポート期限は<Link href="/knowledge/python/" className="text-blue-600 hover:underline">Pythonとは</Link>の一覧にまとめています。
          </p>
        </section>

        <section id="career" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職・技術面接との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Pythonのオブジェクト指向は、他の言語の経験がある方ほど、違いを説明できるかが問われやすい分野です。当サイトでは、Java・C#などの経験がある30〜40代の方がPythonの案件に応募する場合、本記事で確かめた次の3点を自分の言葉で説明できるよう準備することをおすすめしています。
          </p>
          <ul className="text-slate-600 leading-relaxed space-y-2 list-disc pl-5 mb-4">
            <li>private がなく、_ の慣習と @property でカプセル化すること</li>
            <li>super() が MRO で次のクラスを呼ぶこと</li>
            <li>継承を使わないダックタイピングと、それを型で表す Protocol・ABC の違い</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            コーディング試験の形式は<Link href="/knowledge/coding-test/" className="text-blue-600 hover:underline">コーディングテスト対策</Link>、面接での技術的な質問への備えは<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接対策</Link>、Pythonエンジニアの年収と求人の探し方は<Link href="/skill/python/" className="text-blue-600 hover:underline">Pythonエンジニアの転職ガイド</Link>でご説明しています。
          </p>
        </section>

        <section id="faq" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-slate-200 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-3 bg-slate-50 hover:bg-slate-100 transition-colors font-medium text-sm text-slate-800">
                  <span>Q. {faq.q}</span>
                  <span className="ml-4 text-slate-400 group-open:rotate-180 transition-transform">&#9662;</span>
                </summary>
                <div className="px-5 py-3 text-sm text-slate-600 leading-relaxed">A. {faq.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section id="sources" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月2日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            {[
              { name: "Python ドキュメント「9. クラス」（チュートリアル・日本語版）", href: "https://docs.python.org/ja/3/tutorial/classes.html" },
              { name: "Python ドキュメント「用語集」（日本語版）", href: "https://docs.python.org/ja/3/glossary.html" },
              { name: "Python documentation「3. Data model」", href: "https://docs.python.org/3/reference/datamodel.html" },
              { name: "Python documentation「dataclasses — Data Classes」", href: "https://docs.python.org/3/library/dataclasses.html" },
              { name: "Python documentation「abc — Abstract Base Classes」", href: "https://docs.python.org/3/library/abc.html" },
              { name: "Python documentation「typing — Support for type hints」", href: "https://docs.python.org/3/library/typing.html" },
              { name: "Python documentation「Built-in Functions」（property）", href: "https://docs.python.org/3/library/functions.html" },
              { name: "What's New In Python 3.0", href: "https://docs.python.org/3/whatsnew/3.0.html" },
              { name: "What's New in Python 2.6", href: "https://docs.python.org/3/whatsnew/2.6.html" },
              { name: "What's New In Python 3.7", href: "https://docs.python.org/3/whatsnew/3.7.html" },
              { name: "What's New In Python 3.10", href: "https://docs.python.org/3/whatsnew/3.10.html" },
              { name: "What's New In Python 3.11", href: "https://docs.python.org/3/whatsnew/3.11.html" },
              { name: "PEP 8 – Style Guide for Python Code", href: "https://peps.python.org/pep-0008/" },
              { name: "PEP 557 – Data Classes", href: "https://peps.python.org/pep-0557/" },
              { name: "PEP 544 – Protocols: Structural subtyping (static duck typing)", href: "https://peps.python.org/pep-0544/" },
              { name: "PEP 3119 – Introducing Abstract Base Classes", href: "https://peps.python.org/pep-3119/" },
              { name: "PEP 634 – Structural Pattern Matching: Specification", href: "https://peps.python.org/pep-0634/" },
              { name: "PEP 673 – Self Type", href: "https://peps.python.org/pep-0673/" },
              { name: "Python Developer's Guide「Status of Python versions」", href: "https://devguide.python.org/versions/" },
            ].map((s) => (
              <li key={s.href}>
                {s.name}：<a href={s.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{s.href}</a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Pythonとは", href: "/knowledge/python/" },
              { name: "Pythonエンジニアの転職ガイド", href: "/skill/python/" },
              { name: "コーディングテスト対策", href: "/knowledge/coding-test/" },
              { name: "技術面接対策", href: "/knowledge/tech-interview/" },
              { name: "C#の将来性", href: "/knowledge/csharp/" },
              { name: "プログラミング言語の人気ランキング", href: "/knowledge/popular-languages/" },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors">
                {item.name} →
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
