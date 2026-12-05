/*
  暗号方式の歴史のデータ。2026年12月1日時点。
  research/rsa-rumor-2026/build_history.py が evidence-history.md から生成する。手で直さない。
*/
window.CRYPTO_HISTORY = {
 "asOf": "2026-12-01",
 "asOfLabel": "2026年12月1日",
 "cats": [
  {
   "id": "classic",
   "label": "古典暗号"
  },
  {
   "id": "machine",
   "label": "機械暗号"
  },
  {
   "id": "symmetric",
   "label": "共通鍵暗号"
  },
  {
   "id": "publickey",
   "label": "公開鍵暗号"
  },
  {
   "id": "hash",
   "label": "ハッシュ"
  },
  {
   "id": "attack",
   "label": "解読・攻撃"
  },
  {
   "id": "policy",
   "label": "標準化・制度"
  },
  {
   "id": "quantum",
   "label": "量子・耐量子"
  }
 ],
 "eras": [
  {
   "id": "classic",
   "make": "シーザー暗号、ヴィジュネル型の多表式暗号",
   "break": "文字の出現頻度を数える頻度分析、鍵の長さを割り出すカシスキーの解読法",
   "name": "古典暗号の時代",
   "period": "古代 – 1916",
   "summary": "文字を並べ替えたり置き換えたりする手作業の暗号と、文字の出現頻度などから解く技術が、何世紀もかけて競い合った。"
  },
  {
   "id": "machine",
   "make": "エニグマ、パープル、ローレンツ暗号",
   "break": "ボンブ（解読の機械）、初期の電子計算機コロッサス",
   "name": "機械暗号と2つの世界大戦",
   "period": "1917 – 1944",
   "summary": "回転する円盤で文字を置き換える暗号機が軍事の通信を守り、解読する側も機械と初期の電子計算機で対抗した。"
  },
  {
   "id": "theory",
   "make": "共通鍵暗号 DES、Diffie–Hellman 鍵交換、RSA",
   "break": "シャノンが「解けない暗号」の条件を数学で示し、安全性を計算量で測る考え方が広まった",
   "name": "情報理論と公開鍵暗号の誕生",
   "period": "1945 – 1978",
   "summary": "シャノンが暗号を数学として扱い、計算機の時代の共通鍵暗号 DES と、鍵を事前に共有しなくてよい公開鍵暗号が生まれた。"
  },
  {
   "id": "internet",
   "make": "PGP、SSL/TLS",
   "break": "差分解読法と線形解読法、DES の総当たり解読、量子計算機の Shor のアルゴリズム",
   "name": "暗号の公開とインターネット",
   "period": "1979 – 2000",
   "summary": "暗号が軍や政府の外へ広がり、Web の通信を守る SSL/TLS が生まれた。量子計算機で公開鍵暗号を解く Shor のアルゴリズムも示された。"
  },
  {
   "id": "standard",
   "make": "AES、Let's Encrypt による HTTPS の普及",
   "break": "ハッシュ関数 MD5 の衝突、RSA-768 の分解",
   "name": "標準化と攻撃の時代",
   "period": "2001 – 2015",
   "summary": "AES が標準になる一方、ハッシュ関数の衝突や規格への疑いなど、使われている暗号の弱点が次々に見つかった。"
  },
  {
   "id": "quantum",
   "make": "TLS 1.3、耐量子暗号（ML-KEM など）",
   "break": "SHA-1 の衝突の実証、AI の手を借りた RSA-896 の分解、量子計算機に必要な規模の見積もりの低下",
   "name": "量子計算機への備え",
   "period": "2016 – 2026",
   "summary": "量子計算機に耐える暗号の標準づくりと移行が始まった。RSA の分解記録は AI の手も借りて更新されたが、2048ビットにはまだ遠い。"
  }
 ],
 "events": [
  {
   "n": 1,
   "y": -5,
   "ylabel": "前5世紀末",
   "t": "スキュタレー",
   "d": "棒に革ひもを巻いて書く転置式の道具とされる。スパルタのリュサンドロスの逸話（プルタルコス）で知られる",
   "c": "classic",
   "key": true,
   "src": [
    "https://en.wikipedia.org/wiki/Scytale",
    "https://research-information.bris.ac.uk/ws/files/263833703/Myths_and_Histories_of_the_Spartan_scytale_29_11_2020.pdf"
   ],
   "conf": "二次情報",
   "era": "classic"
  },
  {
   "n": 2,
   "y": -1,
   "ylabel": "前1世紀",
   "t": "シーザー暗号",
   "d": "各文字を 3 つ後ろの文字に置き換える換字式。スエトニウス『神君ユリウス伝』56 節が出典",
   "c": "classic",
   "key": true,
   "src": [
    "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius*.html"
   ],
   "conf": "確認済",
   "era": "classic"
  },
  {
   "n": 3,
   "y": 850,
   "ylabel": "9世紀",
   "t": "アル＝キンディーの頻度分析",
   "d": "『暗号文解読に関する論考』で、文字の出現頻度から換字式暗号を解く方法を記した。現存最古の解読法の記述",
   "c": "attack",
   "key": true,
   "src": [
    "https://en.wikipedia.org/wiki/Ibn_Adlan",
    "https://arxiv.org/pdf/1211.6847"
   ],
   "conf": "二次情報",
   "era": "classic"
  },
  {
   "n": 4,
   "y": 1466,
   "ylabel": "1466〜1467年",
   "t": "アルベルティの暗号円盤",
   "d": "『暗号論（De componendis cifris）』で、内外 2 枚の円盤を回して使う多表式暗号を示した",
   "c": "classic",
   "key": true,
   "src": [
    "https://www.britannica.com/topic/cryptology/History-of-cryptology",
    "https://www.britannica.com/quiz/codes-secrets-and-ciphers-quiz"
   ],
   "conf": "確認",
   "era": "classic"
  },
  {
   "n": 5,
   "y": 1553,
   "ylabel": "1553年",
   "t": "ベラーゾの多表式暗号",
   "d": "繰り返す鍵語で換字表を切り替える方式。今「ヴィジュネル暗号」と呼ばれる方式の実際の考案者",
   "c": "classic",
   "key": true,
   "src": [
    "https://www.staff.uni-mainz.de/pommeren/Cryptology/Classic/2_Polyalph/Renaissance.html",
    "https://en.wikipedia.org/wiki/Vigen%C3%A8re_cipher"
   ],
   "conf": "二次情報",
   "era": "classic"
  },
  {
   "n": 6,
   "y": 1586,
   "ylabel": "1586年",
   "t": "ヴィジュネル『暗号論』",
   "d": "ヴィジュネルが記したのは平文などを鍵に使う自動鍵式。19 世紀にベラーゾの方式がヴィジュネルの名で呼ばれるようになった",
   "c": "classic",
   "key": false,
   "src": [
    "https://en.wikipedia.org/wiki/Vigen%C3%A8re_cipher",
    "https://www.historyofinformation.com/detail.php?id=1678"
   ],
   "conf": "二次情報",
   "era": "classic"
  },
  {
   "n": 7,
   "y": 1790,
   "ylabel": "1790年代前半",
   "t": "ジェファーソンのホイール暗号",
   "d": "文字を刻んだ 36 枚の円盤を軸に並べる方式。実際に作って使われた記録はなく、帰属も確定していない",
   "c": "classic",
   "key": true,
   "src": [
    "https://www.monticello.org/research-education/thomas-jefferson-encyclopedia/wheel-cipher/",
    "https://www.cryptomuseum.com/crypto/usa/jefferson/index.htm"
   ],
   "conf": "確認",
   "era": "classic"
  },
  {
   "n": 8,
   "y": 1854,
   "ylabel": "1854年",
   "t": "プレイフェア暗号",
   "d": "5×5 の文字表で 2 文字ずつ換字する方式。考案者はホイートストン。名前は英外務省に推したプレイフェア卿から",
   "c": "classic",
   "key": true,
   "src": [
    "https://www.britannica.com/topic/Playfair-cipher",
    "https://www.nsa.gov/portals/75/documents/news-features/declassified-documents/friedman-documents/correspondence/FOLDER_152/41746329078557.pdf"
   ],
   "conf": "確認",
   "era": "classic"
  },
  {
   "n": 9,
   "y": 1854,
   "ylabel": "1854年ごろ",
   "t": "バベッジによるヴィジュネル型暗号の解読",
   "d": "バベッジは変種を解いたが公表しなかった。業績が知られたのは後世になってから",
   "c": "attack",
   "key": false,
   "src": [
    "https://en.wikipedia.org/wiki/Vigen%C3%A8re_cipher"
   ],
   "conf": "二次情報",
   "era": "classic"
  },
  {
   "n": 10,
   "y": 1863,
   "ylabel": "1863年",
   "t": "カシスキーの解読法",
   "d": "『暗号と解読術』で、繰り返し現れる文字列の間隔から鍵の長さを割り出す一般的な解読法を初めて公表",
   "c": "attack",
   "key": true,
   "src": [
    "https://en.wikipedia.org/wiki/Vigen%C3%A8re_cipher",
    "https://www.staff.uni-mainz.de/pommeren/Cryptology/Classic/2_Polyalph/Renaissance.html"
   ],
   "conf": "二次情報",
   "era": "classic"
  },
  {
   "n": 11,
   "y": 1882,
   "ylabel": "1882年",
   "t": "フランク・ミラーのワンタイムパッド",
   "d": "電信用の符号を使い捨ての乱数で二重に暗号化する方式。バーナムらより約 35 年早い",
   "c": "classic",
   "key": false,
   "src": [
    "https://www.cs.columbia.edu/~smb/papers/history_abstracts.html"
   ],
   "conf": "二次情報",
   "era": "classic"
  },
  {
   "n": 12,
   "y": 1883,
   "ylabel": "1883年1〜2月",
   "t": "ケルクホフスの原理",
   "d": "「方式が敵に知られても安全であるべき」など軍用暗号の 6 原則を示した",
   "c": "policy",
   "key": false,
   "src": [
    "https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle"
   ],
   "conf": "二次情報",
   "era": "classic"
  },
  {
   "n": 13,
   "y": 1917,
   "ylabel": "1917年1月〜3月",
   "t": "ツィンメルマン電報",
   "d": "独外相の対メキシコ同盟提案を英国の Room 40 が解読。2 月 24 日に米政府へ渡り、3 月 1 日に報道、4 月 6 日に米国参戦",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.archives.gov/education/lessons/zimmermann"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 14,
   "y": 1917,
   "ylabel": "1917〜1919年",
   "t": "バーナム暗号",
   "d": "テレタイプの符号と鍵テープを 1 ビットずつ足し合わせる方式（US 1,310,719）。鍵を使い捨てにする発想はモーボーンによる",
   "c": "symmetric",
   "key": true,
   "src": [
    "https://patents.google.com/patent/US1310719",
    "https://www.cryptomuseum.com/crypto/usa/telekrypton/index.htm"
   ],
   "conf": "確認",
   "era": "machine"
  },
  {
   "n": 15,
   "y": 1918,
   "ylabel": "1918年2月23日",
   "t": "エニグマの特許",
   "d": "シェルビウスがローター式暗号機の特許を出した。のちのエニグマの原型",
   "c": "machine",
   "key": true,
   "src": [
    "https://www.cryptomuseum.com/crypto/enigma/hist.htm"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 17,
   "y": 1922,
   "ylabel": "1922年",
   "t": "米陸軍 M-94",
   "d": "ジェファーソンのホイールと同じ原理の円盤式暗号器を米陸軍が採用",
   "c": "machine",
   "key": false,
   "src": [
    "https://www.cryptomuseum.com/crypto/usa/m94/index.htm"
   ],
   "conf": "確認",
   "era": "machine"
  },
  {
   "n": 16,
   "y": 1923,
   "ylabel": "1923〜1930年",
   "t": "エニグマの商用化と独軍への採用",
   "d": "1923 年に商用機の販売開始。独海軍は 1926 年、陸軍は 1928 年に採用。標準の Enigma I は 1930 年 6 月 1 日に運用開始",
   "c": "machine",
   "key": false,
   "src": [
    "https://www.cryptomuseum.com/crypto/enigma/hist.htm"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 18,
   "y": 1932,
   "ylabel": "1932年12月",
   "t": "ポーランドのエニグマ解読",
   "d": "レイェフスキが数学的な手法で独軍エニグマのローター配線を割り出した",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.cryptomuseum.com/crypto/enigma/hist.htm",
    "https://www.nsa.gov/portals/75/documents/about/cryptologic-heritage/historical-figures-publications/publications/wwii/solving_enigma.pdf"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 19,
   "y": 1938,
   "ylabel": "1938年",
   "t": "ポーランドのボンバ",
   "d": "鍵の探索を機械化した装置。ワルシャワの AVA 社が 6 台製造",
   "c": "attack",
   "key": false,
   "src": [
    "https://eng.ipn.gov.pl/download/2/24527/Firsttofightenglish.pdf"
   ],
   "conf": "確認",
   "era": "machine"
  },
  {
   "n": 20,
   "y": 1939,
   "ylabel": "1939年2月",
   "t": "日本外務省が九七式欧文印字機を導入",
   "d": "米国が「パープル」と呼んだ外交用暗号機。主要な在外公館で使われた",
   "c": "machine",
   "key": true,
   "src": [
    "https://www.nsa.gov/History/Cryptologic-History/Historical-Events/Article-View/Article/2740690/red-and-purple/",
    "https://en.wikipedia.org/wiki/Type_B_Cipher_Machine"
   ],
   "conf": "確認",
   "era": "machine"
  },
  {
   "n": 21,
   "y": 1939,
   "ylabel": "1939年7月25〜26日",
   "t": "ピリの会談",
   "d": "ポーランドが英仏にエニグマ解読の成果と装置を引き渡した",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.gchq.gov.uk/information/the-pyry-forest-meeting",
    "https://www.cryptomuseum.com/crypto/enigma/hist.htm"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 22,
   "y": 1940,
   "ylabel": "1940年3月14日",
   "t": "英国のボンブ初号機「Victory」",
   "d": "チューリングが設計した鍵探索機がブレッチリー・パークで稼働。8 月にウェルチマンの改良を入れた Agnus が稼働。戦時中に約 211 台",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.tnmoc.org/bombe"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 23,
   "y": 1940,
   "ylabel": "1940年9月20日",
   "t": "パープルの解読",
   "d": "米陸軍 SIS のグロッチャンが規則性を見つけ、解読の突破口になった。チームの長はローレット",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.nsa.gov/About-Us/Current-Leadership/Article-View/Article/1621585/genevieve-grotjan-feinstein",
    "https://www.nsa.gov/History/National-Cryptologic-Museum/Exhibits-Artifacts/Exhibit-View/Article/2718925/the-magic-of-purple/"
   ],
   "conf": "確認",
   "era": "machine"
  },
  {
   "n": 24,
   "y": 1941,
   "ylabel": "1941年8月30日〜1942年",
   "t": "ローレンツ暗号（タニー）の構造解明",
   "d": "同じ鍵設定での再送をティルトマンが手で解読。実機を見ないままタットが 12 輪の構造を推定",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.tnmoc.org/tunny-heath-robinson",
    "https://uwaterloo.ca/combinatorics-and-optimization/contacts/william-t-tutte"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 25,
   "y": 1942,
   "ylabel": "1942年6月",
   "t": "ミッドウェー海戦と JN-25",
   "d": "米海軍が日本海軍の暗号 JN-25 を部分的に読み、攻撃目標「AF」がミッドウェーだと突き止めた",
   "c": "attack",
   "key": false,
   "src": [
    "https://www.nsa.gov/portals/75/documents/about/cryptologic-heritage/historical-figures-publications/publications/wwii/battle-midway.pdf",
    "https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-006/h-006-2.html"
   ],
   "conf": "確認",
   "era": "machine"
  },
  {
   "n": 26,
   "y": 1943,
   "ylabel": "1943年6月",
   "t": "ヒース・ロビンソン",
   "d": "ローレンツ暗号の解読を補助する機械。コロッサスの前身",
   "c": "attack",
   "key": false,
   "src": [
    "https://www.tnmoc.org/tunny-heath-robinson"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 27,
   "y": 1944,
   "ylabel": "1944年1〜2月",
   "t": "コロッサス Mk1",
   "d": "フラワーズが作った電子式の解読機。ローレンツ暗号の鍵設定の探索に使われた",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.cryptomuseum.com/crypto/colossus/index.htm",
    "https://www.tnmoc.org/colossus"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 28,
   "y": 1944,
   "ylabel": "1944年6月1日",
   "t": "コロッサス Mk2",
   "d": "ノルマンディー上陸作戦の 5 日前に初号機が届いた。終戦までに計 10 台",
   "c": "attack",
   "key": false,
   "src": [
    "https://www.cryptomuseum.com/crypto/colossus/index.htm"
   ],
   "conf": "確認済",
   "era": "machine"
  },
  {
   "n": 29,
   "y": 1945,
   "ylabel": "1945年・1949年",
   "t": "シャノンの完全秘匿性",
   "d": "「秘匿系の通信理論」で、解読不能な暗号はワンタイムパッドと同じ条件を満たす必要があると示した",
   "c": "symmetric",
   "key": true,
   "src": [
    "https://ieeexplore.ieee.org/document/6769090",
    "https://www.iacr.org/museum/shannon/wdiffie-preface.pdf"
   ],
   "conf": "確認",
   "era": "theory"
  },
  {
   "n": 30,
   "y": 1969,
   "ylabel": "1969年末〜1970年",
   "t": "GCHQ のエリスが「非秘密暗号」を着想",
   "d": "鍵を事前に共有しなくても暗号通信ができることを示した。1997 年まで機密",
   "c": "publickey",
   "key": true,
   "src": [
    "https://ethw.org/Milestones:Invention_of_Public-key_Cryptography,_1969_-_1975",
    "https://www.gchq.gov.uk/person/james-ellis"
   ],
   "conf": "確認済",
   "era": "theory"
  },
  {
   "n": 31,
   "y": 1973,
   "ylabel": "1973年",
   "t": "GCHQ のコックスが RSA 相当の方式を考案",
   "d": "入局直後に素因数分解の難しさを使う方式を考えた",
   "c": "publickey",
   "key": true,
   "src": [
    "https://ethw.org/Milestones:Invention_of_Public-key_Cryptography,_1969_-_1975",
    "https://www.gchq.gov.uk/person/malcolm-williamson"
   ],
   "conf": "確認済",
   "era": "theory"
  },
  {
   "n": 32,
   "y": 1974,
   "ylabel": "1974年ごろ",
   "t": "GCHQ のウィリアムソンが鍵交換を考案",
   "d": "今の Diffie–Hellman 鍵交換にあたる方式",
   "c": "publickey",
   "key": false,
   "src": [
    "https://ethw.org/Milestones:Invention_of_Public-key_Cryptography,_1969_-_1975",
    "https://www.gchq.gov.uk/person/malcolm-williamson"
   ],
   "conf": "確認済",
   "era": "theory"
  },
  {
   "n": 33,
   "y": 1976,
   "ylabel": "1976年11月",
   "t": "Diffie–Hellman 鍵交換",
   "d": "論文「暗号の新しい方向」で公開鍵暗号の考え方と鍵交換を公表",
   "c": "publickey",
   "key": true,
   "src": [
    "https://ieeexplore.ieee.org/document/1055638",
    "https://www-ee.stanford.edu/~hellman/publications/24.pdf"
   ],
   "conf": "確認",
   "era": "theory"
  },
  {
   "n": 34,
   "y": 1977,
   "ylabel": "1977年1月15日",
   "t": "DES（FIPS 46）",
   "d": "米国標準局が IBM 案をもとに定めた 56 ビット鍵のブロック暗号",
   "c": "symmetric",
   "key": true,
   "src": [
    "https://csrc.nist.gov/pubs/fips/46/final"
   ],
   "conf": "確認済",
   "era": "theory"
  },
  {
   "n": 35,
   "y": 1977,
   "ylabel": "1977年8月",
   "t": "RSA の一般向け紹介",
   "d": "ガードナーが Scientific American の連載で RSA と RSA-129 の懸賞問題を紹介",
   "c": "publickey",
   "key": false,
   "src": [
    "https://en.wikipedia.org/wiki/RSA_numbers"
   ],
   "conf": "二次情報",
   "era": "theory"
  },
  {
   "n": 36,
   "y": 1978,
   "ylabel": "1978年2月",
   "t": "RSA 論文",
   "d": "リベスト・シャミア・エーデルマンが Communications of the ACM 21(2) に発表",
   "c": "publickey",
   "key": true,
   "src": [
    "https://dl.acm.org/doi/10.1145/359340.359342"
   ],
   "conf": "確認",
   "era": "theory"
  },
  {
   "n": 37,
   "y": 1983,
   "ylabel": "1983年9月20日",
   "t": "RSA の米国特許",
   "d": "MIT が米国特許 4,405,829 を取得し、RSA 社が独占ライセンスを持った",
   "c": "policy",
   "key": false,
   "src": [
    "https://cs.stanford.edu/people/eroberts/cs201/projects/software-patents/rsa.html",
    "https://datatracker.ietf.org/ipr/195/history/"
   ],
   "conf": "二次情報",
   "era": "internet"
  },
  {
   "n": 38,
   "y": 1985,
   "ylabel": "1985年",
   "t": "楕円曲線暗号",
   "d": "コブリッツとミラーがそれぞれ独立に提案。短い鍵で同等の安全性を得られる",
   "c": "publickey",
   "key": true,
   "src": [
    "https://www.doi.org/10.1007/3-540-39799-X_31",
    "https://doi.org/10.2307/2007884"
   ],
   "conf": "確認",
   "era": "internet"
  },
  {
   "n": 39,
   "y": 1990,
   "ylabel": "1990年",
   "t": "差分解読法",
   "d": "ビハムとシャミアが公表。IBM は 1974 年に知っていて DES をこれに強く設計したと 1994 年に明かされた",
   "c": "attack",
   "key": false,
   "src": [
    "https://luca-giuzzi.unibs.it/corsi/Support/papers-cryptography/coppersmith.pdf"
   ],
   "conf": "二次情報",
   "era": "internet"
  },
  {
   "n": 40,
   "y": 1991,
   "ylabel": "1991年3月18日",
   "t": "RSA 素因数分解チャレンジ開始",
   "d": "RSA 研究所が懸賞付きの合成数を公開。2007 年に終了",
   "c": "attack",
   "key": false,
   "src": [
    "https://en.wikipedia.org/wiki/RSA_Factoring_Challenge"
   ],
   "conf": "二次情報",
   "era": "internet"
  },
  {
   "n": 41,
   "y": 1991,
   "ylabel": "1991年6月",
   "t": "PGP 1.0",
   "d": "ジマーマンが公開鍵暗号を使うメール暗号ソフトを無償で公開。輸出規制をめぐる捜査は 1996 年初めに打ち切り",
   "c": "publickey",
   "key": true,
   "src": [
    "https://www.mit.edu/~prz/text/PGP_10thAnniversary.txt",
    "https://www.philzimmermann.com/EN/background/background.html"
   ],
   "conf": "確認済",
   "era": "internet"
  },
  {
   "n": 42,
   "y": 1993,
   "ylabel": "1993年",
   "t": "線形解読法（松井充）",
   "d": "三菱電機の松井が考案。1994 年に 16 段の DES を 2^43 組の既知平文で解く実験に初めて成功",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.doi.org/10.1007/3-540-48285-7_33",
    "https://www.doi.org/10.1007/3-540-48658-5_1"
   ],
   "conf": "確認",
   "era": "internet"
  },
  {
   "n": 43,
   "y": 1993,
   "ylabel": "1993年4月16日",
   "t": "クリッパーチップ",
   "d": "米政府が鍵を預託する暗号チップを発表。1994 年 2 月に FIPS 185。批判を受けて普及しなかった",
   "c": "policy",
   "key": false,
   "src": [
    "https://archive.epic.org/crypto/clipper",
    "https://w2.eff.org/Privacy/Key_escrow/Clipper/fips_clipper_ees.approval"
   ],
   "conf": "確認",
   "era": "internet"
  },
  {
   "n": 44,
   "y": 1994,
   "ylabel": "1994年4月",
   "t": "RSA-129 の分解",
   "d": "約 600 人のボランティアと約 1600 台の計算機で分解。暗号文は「THE MAGIC WORDS ARE SQUEAMISH OSSIFRAGE」",
   "c": "attack",
   "key": true,
   "src": [
    "https://en.wikipedia.org/wiki/RSA_numbers",
    "https://en.wikipedia.org/wiki/The_Magic_Words_are_Squeamish_Ossifrage"
   ],
   "conf": "二次情報",
   "era": "internet"
  },
  {
   "n": 45,
   "y": 1994,
   "ylabel": "1994年11月",
   "t": "Shor のアルゴリズム",
   "d": "量子計算機なら素因数分解と離散対数を多項式時間で解けることを示した（FOCS 1994）",
   "c": "quantum",
   "key": true,
   "src": [
    "https://arxiv.org/abs/quant-ph/9508027"
   ],
   "conf": "確認",
   "era": "internet"
  },
  {
   "n": 46,
   "y": 1995,
   "ylabel": "1995年2月",
   "t": "SSL 2.0",
   "d": "Netscape が仕様を公開。Web の暗号化通信が広まるきっかけ。2011 年に RFC 6176 で使用禁止",
   "c": "policy",
   "key": true,
   "src": [
    "https://www.rfc-editor.org/rfc/rfc6176"
   ],
   "conf": "確認済",
   "era": "internet"
  },
  {
   "n": 47,
   "y": 1996,
   "ylabel": "1996年",
   "t": "SSL 3.0",
   "d": "SSL 2.0 の欠陥を直した版。2014 年の POODLE 攻撃を受け 2015 年 6 月に RFC 7568 で廃止",
   "c": "policy",
   "key": false,
   "src": [
    "https://www.rfc-editor.org/rfc/rfc7568"
   ],
   "conf": "確認済",
   "era": "internet"
  },
  {
   "n": 48,
   "y": 1996,
   "ylabel": "1996年",
   "t": "MISTY（三菱電機）",
   "d": "差分・線形解読法への安全性を証明できる 64 ビットブロック暗号。改良版 KASUMI が 2000 年 1 月に携帯電話（W-CDMA）の標準暗号に",
   "c": "symmetric",
   "key": false,
   "src": [
    "https://www.giho.mitsubishielectric.co.jp/giho/pdf/2002/0204103.pdf",
    "https://en.wikipedia.org/wiki/KASUMI"
   ],
   "conf": "確認",
   "era": "internet"
  },
  {
   "n": 49,
   "y": 1997,
   "ylabel": "1997年12月",
   "t": "GCHQ が先行発見を公表",
   "d": "コックスが 12 月 18 日の講演で公開鍵暗号の先行研究を明かした。エリスはその約 1 か月前の 11 月 25 日に死去",
   "c": "publickey",
   "key": true,
   "src": [
    "https://ethw.org/Milestones:Invention_of_Public-key_Cryptography,_1969_-_1975",
    "https://www.gchq.gov.uk/person/james-ellis"
   ],
   "conf": "確認済",
   "era": "internet"
  },
  {
   "n": 50,
   "y": 1998,
   "ylabel": "1998年7月15日",
   "t": "DES の総当たり解読（Deep Crack）",
   "d": "EFF の専用機が 56 時間で DES 鍵を発見。費用は 25 万ドル未満。1999 年 1 月 19 日には分散計算と組んで 22 時間 15 分",
   "c": "attack",
   "key": true,
   "src": [
    "https://w2.eff.org/Privacy/Crypto/Crypto_misc/DESCracker/HTML/19980716_eff_des_faq.html",
    "https://w2.eff.org/Privacy/Crypto/Crypto_misc/DESCracker/HTML/19990119_deschallenge3.html"
   ],
   "conf": "確認済",
   "era": "internet"
  },
  {
   "n": 51,
   "y": 1999,
   "ylabel": "1999年1月",
   "t": "TLS 1.0（RFC 2246）",
   "d": "IETF が SSL 3.0 を引き継いで標準化。2021 年 3 月の RFC 8996 で TLS 1.1 とともに廃止",
   "c": "policy",
   "key": true,
   "src": [
    "https://www.rfc-editor.org/info/rfc2246",
    "https://www.rfc-editor.org/info/rfc8996"
   ],
   "conf": "確認済",
   "era": "internet"
  },
  {
   "n": 52,
   "y": 2000,
   "ylabel": "2000年度",
   "t": "CRYPTREC の発足",
   "d": "電子政府で使う暗号の安全性を評価する日本の事業。当初は 3 年の予定で始まった",
   "c": "policy",
   "key": true,
   "src": [
    "https://www.cryptrec.go.jp/about.html"
   ],
   "conf": "確認済",
   "era": "internet"
  },
  {
   "n": 53,
   "y": 2000,
   "ylabel": "2000年",
   "t": "Camellia（NTT・三菱電機）",
   "d": "国産の 128 ビットブロック暗号。2005 年に ISO/IEC 18033-3 と IETF の RFC に採用",
   "c": "symmetric",
   "key": true,
   "src": [
    "https://info.isl.ntt.co.jp/crypt/camellia/standard.html",
    "https://group.ntt/en/newsrelease/pdf/news/news05e/0505/050526.pdf"
   ],
   "conf": "確認",
   "era": "internet"
  },
  {
   "n": 54,
   "y": 2000,
   "ylabel": "2000年9月6日",
   "t": "RSA 特許の開放と満了",
   "d": "RSA 社が満了の 2 週間前にアルゴリズムをパブリックドメインに開放",
   "c": "policy",
   "key": true,
   "src": [
    "https://www.linuxtoday.com/infrastructure/rsasecurity-com-rsa-security-releases-rsa-encryption-algorithm-into-public-domain",
    "https://www.hpcwire.com/2000/09/08/rsa-releases-crypto-patent-ahead-of-schedule/"
   ],
   "conf": "二次情報",
   "era": "internet"
  },
  {
   "n": 55,
   "y": 2000,
   "ylabel": "2000年10月2日",
   "t": "AES に Rijndael を選定",
   "d": "NIST の公募で、ベルギーのダーメンとライメンの方式が選ばれた",
   "c": "symmetric",
   "key": true,
   "src": [
    "https://www.nist.gov/news-events/news/2000/10/commerce-department-announces-winner-global-information-security"
   ],
   "conf": "確認",
   "era": "internet"
  },
  {
   "n": 56,
   "y": 2001,
   "ylabel": "2001年11月26日",
   "t": "AES（FIPS 197）",
   "d": "DES の後継の米国標準。128・192・256 ビット鍵。2023 年 5 月 9 日に改訂",
   "c": "symmetric",
   "key": true,
   "src": [
    "https://csrc.nist.gov/pubs/fips/197/final"
   ],
   "conf": "確認済",
   "era": "standard"
  },
  {
   "n": 57,
   "y": 2001,
   "ylabel": "2001年4月1日",
   "t": "電子署名法の施行",
   "d": "本人による電子署名がある電子文書は真正に成立したと推定される。2000 年 5 月 31 日公布",
   "c": "policy",
   "key": false,
   "src": [
    "https://www.moj.go.jp/MINJI/minji32.html",
    "https://laws.e-gov.go.jp/document?lawid=412AC0000000102"
   ],
   "conf": "確認",
   "era": "standard"
  },
  {
   "n": 58,
   "y": 2003,
   "ylabel": "2003年2月20日",
   "t": "電子政府推奨暗号リスト",
   "d": "総務省と経済産業省が、政府調達で推奨する暗号の一覧を初めて公表",
   "c": "policy",
   "key": true,
   "src": [
    "https://www.cryptrec.go.jp/about.html",
    "https://www.cryptrec.go.jp/list.html"
   ],
   "conf": "確認済",
   "era": "standard"
  },
  {
   "n": 59,
   "y": 2004,
   "ylabel": "2004年8月",
   "t": "MD5 の衝突",
   "d": "王小雲らが MD4・MD5・HAVAL-128・RIPEMD の衝突を発表",
   "c": "hash",
   "key": true,
   "src": [
    "https://eprint.iacr.org/2004/199"
   ],
   "conf": "確認済",
   "era": "standard"
  },
  {
   "n": 60,
   "y": 2009,
   "ylabel": "2009年12月12日",
   "t": "RSA-768 の分解",
   "d": "768 ビット（232 桁）の分解。青木和麻呂（NTT）を含む国際チームが一般数体篩法で達成",
   "c": "attack",
   "key": true,
   "src": [
    "https://eprint.iacr.org/2010/006",
    "https://members.loria.fr/PZimmermann/records/factor.html"
   ],
   "conf": "確認済",
   "era": "standard"
  },
  {
   "n": 61,
   "y": 2012,
   "ylabel": "2012年6月18日",
   "t": "ペアリング暗号 278 桁の解読",
   "d": "NICT・富士通研究所・九州大学が 923 ビットの問題を解き世界記録。次世代暗号の安全な鍵長の根拠に",
   "c": "attack",
   "key": false,
   "src": [
    "https://www.nict.go.jp/press/2012/06/18-2.html"
   ],
   "conf": "確認",
   "era": "standard"
  },
  {
   "n": 62,
   "y": 2013,
   "ylabel": "2013年3月1日",
   "t": "CRYPTREC 暗号リスト",
   "d": "2003 年のリストを 3 つのリストからなる「CRYPTREC 暗号リスト」に改定",
   "c": "policy",
   "key": false,
   "src": [
    "https://www.cryptrec.go.jp/list.html"
   ],
   "conf": "確認済",
   "era": "standard"
  },
  {
   "n": 63,
   "y": 2013,
   "ylabel": "2013年9月10日",
   "t": "Dual_EC_DRBG の使用中止勧告",
   "d": "裏口の疑いを受け、NIST が乱数生成器 Dual_EC_DRBG を使わないよう勧告。2015 年 6 月に SP 800-90A から削除",
   "c": "policy",
   "key": true,
   "src": [
    "https://csrc.nist.gov/projects/random-bit-generation/rbg-archive/nist-sp-800-90-historical-information",
    "https://csrc.nist.gov/news/2015/nist-computer-security-released-the-nist-sp-800-90"
   ],
   "conf": "確認済",
   "era": "standard"
  },
  {
   "n": 64,
   "y": 2014,
   "ylabel": "2014年4月7日",
   "t": "Heartbleed",
   "d": "OpenSSL の実装の欠陥で、サーバーのメモリから秘密鍵などが漏れうると公表",
   "c": "attack",
   "key": false,
   "src": [
    "https://www.heartbleed.com/",
    "https://www.cisa.gov/news-events/alerts/2014/04/08/openssl-heartbleed-vulnerability-cve-2014-0160"
   ],
   "conf": "確認",
   "era": "standard"
  },
  {
   "n": 65,
   "y": 2015,
   "ylabel": "2015年9月14日",
   "t": "Let's Encrypt",
   "d": "無料で自動発行する認証局が最初の証明書を発行。HTTPS の普及を後押し",
   "c": "policy",
   "key": true,
   "src": [
    "https://letsencrypt.org/2015/09/14/our-first-cert/",
    "https://letsencrypt.org/2015/12/03/entering-public-beta/"
   ],
   "conf": "確認済",
   "era": "standard"
  },
  {
   "n": 66,
   "y": 2016,
   "ylabel": "2016年12月",
   "t": "NIST の耐量子暗号の公募",
   "d": "量子計算機でも破れない公開鍵暗号の標準化を始めた",
   "c": "quantum",
   "key": true,
   "src": [
    "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/call-for-proposals"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 67,
   "y": 2017,
   "ylabel": "2017年2月23日",
   "t": "SHA-1 の衝突（SHAttered）",
   "d": "CWI と Google が実際に衝突する 2 つの PDF を作成。約 900 京回の SHA-1 計算",
   "c": "hash",
   "key": true,
   "src": [
    "https://shattered.io/"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 68,
   "y": 2018,
   "ylabel": "2018年8月",
   "t": "TLS 1.3（RFC 8446）",
   "d": "古い暗号方式を削り、ハンドシェイクを短くした版。2026 年 7 月に RFC 9846 で置き換え",
   "c": "policy",
   "key": true,
   "src": [
    "https://www.rfc-editor.org/rfc/rfc8446"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 69,
   "y": 2019,
   "ylabel": "2019年12月2日",
   "t": "RSA-240 の分解",
   "d": "795 ビット。CADO-NFS を使い、同じ規模の離散対数と合わせて約 4000 コア年",
   "c": "attack",
   "key": false,
   "src": [
    "https://members.loria.fr/PZimmermann/records/factor.html"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 70,
   "y": 2020,
   "ylabel": "2020年2月28日",
   "t": "RSA-250 の分解",
   "d": "829 ビット。約 2700 コア年。2026 年 9 月まで公開記録だった",
   "c": "attack",
   "key": true,
   "src": [
    "https://members.loria.fr/PZimmermann/records/factor.html",
    "https://www.schneier.com/blog/archives/2020/04/rsa-250_factore.html"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 71,
   "y": 2022,
   "ylabel": "2022年7月5日",
   "t": "NIST が耐量子暗号 4 方式を選定",
   "d": "CRYSTALS-Kyber・CRYSTALS-Dilithium・FALCON・SPHINCS+ を選んだ",
   "c": "quantum",
   "key": true,
   "src": [
    "https://www.nist.gov/news-events/news/2022/07/nist-announces-first-four-quantum-resistant-cryptographic-algorithms"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 72,
   "y": 2022,
   "ylabel": "2022年7月30日",
   "t": "SIKE の解読",
   "d": "第 4 ラウンド候補の SIKE を古典計算機 1 コアで約 1 時間で破る攻撃が公表された",
   "c": "quantum",
   "key": false,
   "src": [
    "https://eprint.iacr.org/2022/975"
   ],
   "conf": "確認",
   "era": "quantum"
  },
  {
   "n": 73,
   "y": 2022,
   "ylabel": "2022年12月",
   "t": "NIST が SHA-1 の廃止を決定",
   "d": "2030 年 12 月 31 日までに SHA-1 の使用をやめる方針",
   "c": "hash",
   "key": false,
   "src": [
    "https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm"
   ],
   "conf": "確認",
   "era": "quantum"
  },
  {
   "n": 74,
   "y": 2023,
   "ylabel": "2023年3月30日",
   "t": "CRYPTREC 暗号リストの改定",
   "d": "10 年ぶりの大きな改定（LS-0001-2022）",
   "c": "policy",
   "key": false,
   "src": [
    "https://www.cryptrec.go.jp/list.html"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 75,
   "y": 2024,
   "ylabel": "2024年8月13日",
   "t": "FIPS 203・204・205",
   "d": "耐量子暗号の最初の標準。ML-KEM、ML-DSA、SLH-DSA",
   "c": "quantum",
   "key": true,
   "src": [
    "https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization",
    "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 76,
   "y": 2024,
   "ylabel": "2024年11月12日",
   "t": "NIST IR 8547 案",
   "d": "RSA など量子計算機に弱い公開鍵暗号を 2030 年以降に非推奨、2035 年以降に禁止する案",
   "c": "quantum",
   "key": false,
   "src": [
    "https://csrc.nist.gov/pubs/ir/8547/final"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 77,
   "y": 2025,
   "ylabel": "2025年3月11日",
   "t": "NIST が HQC を選定",
   "d": "ML-KEM の予備として、符号理論にもとづく鍵カプセル化方式を 5 番目に選んだ",
   "c": "quantum",
   "key": true,
   "src": [
    "https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption"
   ],
   "conf": "確認",
   "era": "quantum"
  },
  {
   "n": 78,
   "y": 2025,
   "ylabel": "2025年5月21日",
   "t": "RSA-2048 の量子計算コストの再見積もり",
   "d": "Google のギドニーが「100 万個未満のノイズのある量子ビットで 1 週間未満」と試算。2019 年は 2000 万個で 8 時間",
   "c": "quantum",
   "key": true,
   "src": [
    "https://arxiv.org/abs/2505.15917"
   ],
   "conf": "確認",
   "era": "quantum"
  },
  {
   "n": 79,
   "y": 2025,
   "ylabel": "2025年11月20日",
   "t": "日本政府の耐量子暗号への移行方針",
   "d": "国家サイバー統括室が、政府機関等の移行を原則 2035 年までに行う方針を公表",
   "c": "quantum",
   "key": true,
   "src": [
    "https://www.cyber.go.jp/pdf/press/20251120_PQC_chukantorimatome.pdf"
   ],
   "conf": "確認",
   "era": "quantum"
  },
  {
   "n": 80,
   "y": 2026,
   "ylabel": "2026年3月30日",
   "t": "CRYPTREC 暗号リストの改定",
   "d": "LS-0001-2022R2 として更新",
   "c": "policy",
   "key": false,
   "src": [
    "https://www.cryptrec.go.jp/list.html"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 81,
   "y": 2026,
   "ylabel": "2026年7月",
   "t": "TLS 1.3 の改訂版（RFC 9846）",
   "d": "RFC 8446 と TLS 1.2 の RFC 5246 などを置き換えた",
   "c": "policy",
   "key": false,
   "src": [
    "https://www.rfc-editor.org/info/rfc9846"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 82,
   "y": 2026,
   "ylabel": "2026年9月3日",
   "t": "RSA-260 の分解",
   "d": "862 ビット。Cognition のエリック・ルーが AI エージェント Devin と GPU 版の篩を開発。約 13.5 GPU 年。発表は 9 月 9 日",
   "c": "attack",
   "key": true,
   "src": [
    "https://cognition.com/blog/factoring-rsa-260"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 83,
   "y": 2026,
   "ylabel": "2026年9月19日",
   "t": "RSA-896 の分解",
   "d": "896 ビット（270 桁）。Anthropic のスティーブン・ワイスが Claude で CADO-NFS を GPU 向けに移植。最大 2048 GPU の空き時間で約 30 GPU 年、10.07 日。2026 年 12 月 1 日時点の公開記録",
   "c": "attack",
   "key": true,
   "src": [
    "https://saweis.net/posts/rsa-896.html"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 84,
   "y": 2026,
   "ylabel": "2026年10月27日",
   "t": "NIST IR 8547 最終版",
   "d": "量子計算機に弱い公開鍵暗号の非推奨（2030 年以降）と禁止（2035 年以降）を確定",
   "c": "quantum",
   "key": true,
   "src": [
    "https://csrc.nist.gov/pubs/ir/8547/final",
    "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf"
   ],
   "conf": "確認済",
   "era": "quantum"
  },
  {
   "n": 87,
   "y": 2026,
   "ylabel": "2026年11月下旬",
   "t": "「RSA-2048 が破られた」といううわさ（未確認）",
   "d": "「AI の研究機関が破った」という投稿が SNS で広がった。11 月 29 日に著名な実業家が「何人かから聞いた」と反応したが、根拠は示されていない",
   "c": "attack",
   "key": true,
   "src": [
    "https://www.secure.com/news/rsa-2048-rumor"
   ],
   "conf": "未確認",
   "era": "quantum",
   "rumor": true,
   "link": "../../blog/20261201-rsa-rumor/"
  }
 ],
 "works": [
  {
   "id": "W1",
   "kind": "短編小説",
   "t": "「黄金虫」",
   "orig": "The Gold-Bug",
   "by": "エドガー・アラン・ポー",
   "yl": "1843年",
   "y": 1843,
   "cipher": "数字と記号で書かれた換字式の暗号文を、英語で最も多い文字は e という知識から解く。最も多い記号を e と見て、よく出る3記号の並びを the と読み、単語を広げていく",
   "ev": [
    3
   ],
   "fact": "",
   "src": [
    "https://www.aozora.gr.jp/cards/000094/card2525.html",
    "https://www.eapoe.org/works/tales/goldbga1.htm"
   ],
   "conf": "確認済"
  },
  {
   "id": "W5",
   "kind": "長編小説",
   "t": "『地底旅行』",
   "orig": "Voyage au centre de la Terre",
   "by": "ジュール・ヴェルヌ",
   "yl": "1864年",
   "y": 1864,
   "cipher": "ルーン文字の羊皮紙を書き直した暗号文を、教授は文字を並べ替える転置式と見て解こうとする。最後は全体を逆から読むことで、ラテン語の文が現れる",
   "ev": [
    1
   ],
   "fact": "",
   "src": [
    "https://gutenberg.pglaf.org/cache/epub/4791/pg4791.txt",
    "https://ndlsearch.ndl.go.jp/books/R100000002-I000002562892"
   ],
   "conf": "確認済"
  },
  {
   "id": "W2",
   "kind": "短編小説",
   "t": "「踊る人形」",
   "orig": "The Adventure of the Dancing Men",
   "by": "アーサー・コナン・ドイル",
   "yl": "1903年",
   "y": 1903,
   "cipher": "人形の絵を1文字ずつに当てた換字式の暗号。ホームズは最も多い人形を E と見て、単語の形や人名の見当から残りの文字を埋めていく",
   "ev": [
    3
   ],
   "fact": "",
   "src": [
    "https://www.aozora.gr.jp/cards/000009/card50713.html",
    "https://www.arthur-conan-doyle.com/index.php/The_Adventure_of_the_Dancing_Men"
   ],
   "conf": "確認済"
  },
  {
   "id": "W3",
   "kind": "短編小説",
   "t": "「二銭銅貨」",
   "orig": "",
   "by": "江戸川乱歩",
   "yl": "1923年",
   "y": 1923,
   "cipher": "「南無阿弥陀仏」の6字を、点字の6つの点に当てた暗号。登場人物はまず「黄金虫」にならって e を探すが、日本語の暗号にはその方法が使えないと気付く",
   "ev": [
    3
   ],
   "fact": "",
   "src": [
    "https://www.aozora.gr.jp/cards/001779/card56647.html"
   ],
   "conf": "確認済"
  },
  {
   "id": "W6",
   "kind": "長編小説",
   "t": "『死体をどうぞ』",
   "orig": "Have His Carcase",
   "by": "ドロシー・L・セイヤーズ",
   "yl": "1932年",
   "y": 1932,
   "cipher": "2文字ずつ置き換えるプレイフェア暗号の仕組みを、作中で図を使って説明する。鍵語の分からない手紙を、文字の対と推測した単語から表を組み立てて解く",
   "ev": [
    8
   ],
   "fact": "",
   "src": [
    "https://www.fadedpage.com/showbook.php?pid=20140452",
    "https://ndlsearch.ndl.go.jp/books/R100000002-I000002591653"
   ],
   "conf": "確認済"
  },
  {
   "id": "W11",
   "kind": "映画",
   "t": "『トラ・トラ・トラ！』",
   "orig": "Tora! Tora! Tora!",
   "by": "リチャード・フライシャー、舛田利雄、深作欣二",
   "yl": "1970年",
   "y": 1970,
   "cipher": "米国側がワシントンで日本の外交暗号を解読し、開戦の危機を察知する場面がある",
   "ev": [
    23
   ],
   "fact": "パープルで送られたのは外交電報で、軍の作戦の情報は含まれていなかった",
   "src": [
    "https://eiga.com/movie/47322/",
    "https://www.nsa.gov/History/Cryptologic-History/Historical-Events/Article-View/Article/2740705/"
   ],
   "conf": "確認"
  },
  {
   "id": "W14",
   "kind": "映画",
   "t": "『スニーカーズ』",
   "orig": "Sneakers",
   "by": "フィル・アルデン・ロビンソン",
   "yl": "1992年",
   "y": 1992,
   "cipher": "数学者が大きな数を素因数分解する速い方法を見つけ、どの暗号も解ける装置を作る。その装置をめぐる争奪戦",
   "ev": [
    36
   ],
   "fact": "架空の話。RSA の考案者の一人エーデルマンが数学を監修し、講演の場面のスライドを作った",
   "src": [
    "https://eiga.com/movie/45958/",
    "https://molecularscience.usc.edu/?p=2041"
   ],
   "conf": "確認済"
  },
  {
   "id": "W8",
   "kind": "小説・映画",
   "t": "『暗号機エニグマへの挑戦』（映画の邦題は『エニグマ』）",
   "orig": "Enigma",
   "by": "ロバート・ハリス（小説）、マイケル・アプテッド（映画）",
   "yl": "1995年（映画は2001年）",
   "y": 1995,
   "cipher": "1943年3月のブレッチリー・パークが舞台。U ボートのエニグマの運用が変わって読めなくなり、呼び戻された解読者がボンブを使って再び読もうとする",
   "ev": [
    22
   ],
   "fact": "映画に出てくるボンブの小道具は、ボンブを復元する計画の設計図をもとに作られた",
   "src": [
    "https://www.penguin.co.uk/books/351737/enigma/9780099527923",
    "https://www.tnmoc.org/bh-17-the-film-enigma"
   ],
   "conf": "確認済"
  },
  {
   "id": "W16",
   "kind": "長編小説",
   "t": "『パズル・パレス』",
   "orig": "Digital Fortress",
   "by": "ダン・ブラウン",
   "yl": "1998年",
   "y": 1998,
   "cipher": "米国家安全保障局（NSA）の暗号解読機が、元職員の作った「解けない」暗号に出会う",
   "ev": [
    43
   ],
   "fact": "",
   "src": [
    "https://danbrown.com/digital-fortress/",
    "https://ndlsearch.ndl.go.jp/books/R100000002-I000008152005"
   ],
   "conf": "確認済"
  },
  {
   "id": "W7",
   "kind": "長編小説",
   "t": "『クリプトノミコン』",
   "orig": "Cryptonomicon",
   "by": "ニール・スティーヴンスン",
   "yl": "1999年",
   "y": 1999,
   "cipher": "作中の暗号「Pontifex」は、シュナイアーがこの作品のために設計した手作業の暗号 Solitaire。トランプ54枚を決まった手順で切り混ぜて鍵の列を作り、平文に足していく",
   "ev": [
    14
   ],
   "fact": "設計者のシュナイアーは、Solitaire の安全性は鍵しだいで、同じ鍵を2通の暗号に使ってはいけないと書いている",
   "src": [
    "https://www.schneier.com/academic/solitaire/",
    "https://ndlsearch.ndl.go.jp/books/R100000002-I000003633624"
   ],
   "conf": "確認済"
  },
  {
   "id": "W10",
   "kind": "映画",
   "t": "『U-571』",
   "orig": "U-571",
   "by": "ジョナサン・モストウ",
   "yl": "2000年",
   "y": 2000,
   "cipher": "米海軍の潜水艦乗りが、ドイツの U ボートを奇襲してエニグマと暗号書を奪う",
   "ev": [
    22
   ],
   "fact": "実際に U ボートから海軍用のエニグマと暗号書を初めて押収したのは英海軍で、1941年5月に U-110 から奪った。英国の下院では、映画が英国の水兵を侮辱しているとの質問が出た",
   "src": [
    "https://eiga.com/movie/1720/",
    "https://hansard.parliament.uk/Commons/2000-06-07/debates/5647647c-9d13-4fff-b484-419e47033264/CommonsChamber"
   ],
   "conf": "確認"
  },
  {
   "id": "W13",
   "kind": "映画",
   "t": "『ウインドトーカーズ』",
   "orig": "Windtalkers",
   "by": "ジョン・ウー",
   "yl": "2002年",
   "y": 2002,
   "cipher": "米海兵隊が、ナバホ語を使ったコードで無線連絡する。舞台はサイパン",
   "ev": [
    25
   ],
   "fact": "ナバホ語のコードトーカーは実在し、最初の29人は1942年に入隊した。ナバホ語の単語に軍事用語を割り当てたコードで、日本側は解読できなかった",
   "src": [
    "https://eiga.com/movie/1216/",
    "https://www.archives.gov/publications/prologue/2001/winter/navajo-code-talkers.html"
   ],
   "conf": "確認済"
  },
  {
   "id": "W4",
   "kind": "映画",
   "t": "『ゾディアック』",
   "orig": "Zodiac",
   "by": "デビッド・フィンチャー",
   "yl": "2007年",
   "y": 2007,
   "cipher": "実在の連続殺人犯が新聞社に送りつけた、記号の暗号文を追う",
   "ev": [
    3
   ],
   "fact": "408文字の暗号は、1つの文字に複数の記号を当てて頻度分析を効きにくくした換字式で、1969年に解かれた。340文字の暗号は映画の公開時点では未解読で、2020年12月に3人の解読者が解いた",
   "src": [
    "https://eiga.com/movie/1921/",
    "https://arxiv.org/abs/2403.17350"
   ],
   "conf": "確認済"
  },
  {
   "id": "W9",
   "kind": "映画",
   "t": "『イミテーション・ゲーム　エニグマと天才数学者の秘密』",
   "orig": "The Imitation Game",
   "by": "モルテン・ティルドゥム",
   "yl": "2014年",
   "y": 2014,
   "cipher": "チューリングがブレッチリー・パークで、エニグマを解く機械を作る。毎日変わる設定を、決まった文言を手がかりに機械で絞り込む",
   "ev": [
    22
   ],
   "fact": "作中では機械を「クリストファー」と呼ぶが、実際の初号機の名前は「Victory」。設計にはウェルチマンも加わり、製作は BTM 社が担った。前身にはポーランドのボンバがある",
   "src": [
    "https://eiga.com/movie/80082/",
    "https://www.tnmoc.org/bombe"
   ],
   "conf": "確認済"
  },
  {
   "id": "W15",
   "kind": "ドキュメンタリー映画",
   "t": "『シチズンフォー　スノーデンの暴露』",
   "orig": "Citizenfour",
   "by": "ローラ・ポイトラス",
   "yl": "2014年",
   "y": 2014,
   "cipher": "内部告発者スノーデンと記者たちの接触を記録した作品",
   "ev": [
    41
   ],
   "fact": "最初の連絡には、PGP と互換のソフトによる暗号化メールが使われた。スノーデンは最初に、監督ポイトラスの公開鍵を求めた",
   "src": [
    "https://eiga.com/movie/81884/",
    "https://theintercept.com/2014/10/28/smuggling-snowden-secrets/"
   ],
   "conf": "確認済"
  },
  {
   "id": "W12",
   "kind": "映画",
   "t": "『ミッドウェイ』",
   "orig": "Midway",
   "by": "ローランド・エメリッヒ",
   "yl": "2019年",
   "y": 2019,
   "cipher": "ハワイの解読班が日本海軍の暗号を読み、次の攻撃目標「AF」をミッドウェーと割り出す",
   "ev": [
    25
   ],
   "fact": "「AF」がミッドウェーかを確かめるため、ミッドウェー島から「真水が足りない」という偽の電報を流した話は史実",
   "src": [
    "https://movie.jorudan.co.jp/film/93314/",
    "https://www.nationalww2museum.org/war/articles/battle-midway"
   ],
   "conf": "確認済"
  }
 ],
 "factoring": [
  {
   "name": "RSA-129",
   "year": 1994,
   "bits": 426
  },
  {
   "name": "RSA-768",
   "year": 2009,
   "bits": 768
  },
  {
   "name": "RSA-240",
   "year": 2019,
   "bits": 795
  },
  {
   "name": "RSA-250",
   "year": 2020,
   "bits": 829
  },
  {
   "name": "RSA-260",
   "year": 2026,
   "bits": 862
  },
  {
   "name": "RSA-896",
   "year": 2026,
   "bits": 896
  }
 ],
 "target": {
  "name": "RSA-2048",
  "bits": 2048
 }
};
