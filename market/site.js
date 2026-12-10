/* 반쪽장터 - 언어 선택(한/영/중/일) + 스크롤 등장 효과 */
(function () {
  'use strict';

  var LANGS = [
    { code: 'ko', label: '한국어', html: 'ko' },
    { code: 'en', label: 'English', html: 'en' },
    { code: 'zh', label: '中文', html: 'zh-CN' },
    { code: 'ja', label: '日本語', html: 'ja' }
  ];

  // 한국어 → [English, 中文, 日本語]
  var D = {
    '반쪽장터': ['Half Market', '半份市场', 'ハーフ市場'],
    '소개': ['About', '介绍', '紹介'],
    '사는 법': ['How to', '购买方法', '買い方'],
    '상품': ['Shop', '商品', '商品'],
    '카드뉴스': ['Card news', '卡片新闻', 'カードニュース'],
    '게임': ['Game', '游戏', 'ゲーム'],
    '장바구니': ['Cart', '购物车', 'カート'],
    '반만 필요한데,': ['I only needed half,', '明明只需要一半，', '半分だけ欲しいのに、'],
    '한 통을 샀습니다.': ['but bought a whole one.', '却买了一整个。', '丸ごと買ってしまいました。'],
    '필요한 만큼만 사는 장보기. 소분 · 소포장 · 보관 팁.': [
      'Grocery shopping for just what you need. Portioning · small packs · storage tips.',
      '只买需要的量。分装 · 小包装 · 保存小贴士。',
      '必要な分だけ買う買い物。小分け · 少量パック · 保存のコツ。'],
    '상품 보기': ['See products', '查看商品', '商品を見る'],
    '반쪽으로 사는 법': ['How to buy half', '买一半的方法', '半分で買う方法'],
    'AI 생성 · ChatGPT': ['AI-generated · ChatGPT', 'AI生成 · ChatGPT', 'AI生成 · ChatGPT'],
    '혼자 사는 장보기는': ['Shopping for one', '一个人买菜', 'ひとり暮らしの買い物は'],
    '늘 남습니다.': ['always leaves leftovers.', '总是会剩下。', 'いつも余ります。'],
    '대용량은 다 못 먹고, 소량은 비싸 보입니다. 필요한 만큼을 기준으로 장보는 법을 다룹니다.': [
      "Big packs go uneaten, small ones look pricey. We show how to shop by what you actually need.",
      '大包装吃不完，小包装又显得贵。我们介绍以需要量为标准的购物方法。',
      '大容量は食べきれず、少量は割高に見えます。必要な分を基準にした買い方を紹介します。'],
    '채널명': ['Channel', '频道名', 'チャンネル名'],
    '반쪽장터 (Half Market)': ['Half Market (반쪽장터)', '半份市场 (Half Market)', 'ハーフ市場 (Half Market)'],
    '타깃': ['Target', '目标人群', 'ターゲット'],
    '장을 보면 늘 남겨서 버리는 자취 1~3년 차 20대 1인 가구': [
      'People in their 20s living alone for 1–3 years who always end up throwing food away',
      '独居1~3年、买菜总是剩下扔掉的20多岁单身人士',
      '買い物をするといつも余らせて捨ててしまう、ひとり暮らし1〜3年目の20代'],
    '차별점': ['What makes us different', '差异点', '差別化ポイント'],
    '한 번에 한 품목 · 사는 법과 보관법, 남은 반쪽 활용까지 한 세트 · 훈계 없는 담백한 톤': [
      'One item at a time · how to buy, store and use the other half, all in one set · a plain tone, no lecturing',
      '一次一种食材 · 购买、保存到剩下一半的用法一套搞定 · 不说教的简洁语气',
      '一度にひと品目 · 買い方・保存法・残り半分の活用までワンセット · お説教なしのあっさりトーン'],
    '반쪽으로 사는 3가지 방법': ['3 ways to buy by the half', '买一半的3种方法', '半分で買う3つの方法'],
    '소포장·낱개 코너 찾기': ['Look for small-pack and single-item corners', '寻找小包装、单个销售区', '少量パック・バラ売りコーナーを探す'],
    '반 통·조각 단위 판매처 이용': ['Use stores that sell halves and pieces', '利用按半个、按块销售的商家', '半玉・カット売りのお店を利用する'],
    '사 온 날 바로 소분 보관': ['Portion and store on the day you buy', '买回当天立即分装保存', '買った日にすぐ小分けして保存'],
    '예시: 양배추 반 통': ['Example: half a cabbage', '例：半个卷心菜', '例：キャベツ半玉'],
    '심지를 도려내고 젖은 키친타월을 채운 뒤 랩으로 감싸 냉장 보관. 반쪽장터 — 딱 필요한 만큼만.': [
      'Cut out the core, fill it with a damp paper towel, wrap it and refrigerate. Half Market — just what you need.',
      '挖掉菜心，塞入湿厨房纸，用保鲜膜包好冷藏保存。半份市场——只要刚好需要的量。',
      '芯をくり抜き、濡らしたキッチンペーパーを詰めてラップで包み冷蔵保存。ハーフ市場 — 必要な分だけ。'],
    '반만 담아 보냅니다': ['We pack just half', '只装一半寄给你', '半分だけ詰めてお届け'],
    '가상 상점 · 가격과 구성은 예시입니다': ['Virtual shop · prices and items are examples', '虚拟商店 · 价格和组成仅为示例', 'バーチャルショップ · 価格と内容は例です'],
    '반쪽 채소 박스': ['Half Veggie Box', '半份蔬菜箱', 'ハーフ野菜ボックス'],
    '양배추 1/2통, 대파 반 단, 양파 2개. 한 주 동안 다 쓰는 양만.': [
      'Half a cabbage, half a bunch of green onions, 2 onions. Just enough for one week.',
      '卷心菜1/2个、大葱半捆、洋葱2个。刚好一周用完的量。',
      'キャベツ1/2玉、長ねぎ半束、玉ねぎ2個。1週間で使い切る量だけ。'],
    '담기': ['Add', '加入', '追加'],
    '한 끼 곡물 파우치': ['One-Meal Grain Pouches', '一餐杂粮小袋', '一食分の穀物パウチ'],
    '잡곡을 한 끼 분량씩 나눠 담은 파우치 7개.': [
      '7 pouches of mixed grains, each portioned for one meal.',
      '杂粮按一餐份量分装的小袋7个。',
      '雑穀を一食分ずつ分けたパウチ7個。'],
    '반쪽 단백질 박스': ['Half Protein Box', '半份蛋白质箱', 'ハーフたんぱく質ボックス'],
    '두부 반 모, 달걀 6구, 소분 닭가슴살 2팩.': [
      'Half a block of tofu, 6 eggs, 2 portioned packs of chicken breast.',
      '豆腐半块、鸡蛋6个、分装鸡胸肉2包。',
      '豆腐半丁、卵6個、小分け鶏むね肉2パック。'],
    '소분 보관 키트': ['Portion Storage Kit', '分装保存套装', '小分け保存キット'],
    '지퍼백, 소분 용기, 라벨 스티커. 사 온 날 바로 나눠 담기.': [
      'Zip bags, portion containers and label stickers. Divide it up the day you buy.',
      '密封袋、分装容器、标签贴纸。买回当天就分装好。',
      'ジップ袋、小分け容器、ラベルシール。買った日にすぐ分けて保存。'],
    '첫 콘텐츠 4컷': ['Our first 4-card story', '首期内容 4格', '最初のコンテンツ 4カット'],
    '반만 필요한데, 한 통을 샀습니다.': ['I only needed half, but bought a whole one.', '明明只需要一半，却买了一整个。', '半分だけ欲しいのに、丸ごと買ってしまいました。'],
    '반쪽장터 · 딱 필요한 만큼만 사는 법': ['Half Market · how to buy just what you need', '半份市场 · 只买刚好需要的量', 'ハーフ市場 · 必要な分だけ買う方法'],
    '혼자 사는 장보기는 늘 남습니다.': ['Shopping for one always leaves leftovers.', '一个人买菜总是会剩下。', 'ひとり暮らしの買い物はいつも余ります。'],
    '① 소포장·낱개 코너 찾기': ['① Look for small-pack and single-item corners', '① 寻找小包装、单个销售区', '① 少量パック・バラ売りコーナーを探す'],
    '② 반 통·조각 단위 판매처 이용': ['② Use stores that sell halves and pieces', '② 利用按半个、按块销售的商家', '② 半玉・カット売りのお店を利用する'],
    '③ 사 온 날 바로 소분 보관': ['③ Portion and store on the day you buy', '③ 买回当天立即分装保存', '③ 買った日にすぐ小分けして保存'],
    '반쪽이 잡기': ['Catch the Banjjogi', '抓半半', 'バンチョギをつかまえろ'],
    '시든 채소와 폭탄, 전남친을 피해 반쪽이만 골라 잡으세요.': [
      'Dodge wilted veggies, bombs and the ex — catch only the Banjjogi!',
      '避开蔫菜、炸弹和前男友，只抓半半！',
      'しなびた野菜、爆弾、元カレをよけて、バンチョギだけをつかまえよう！'],
    '한 판에 20·30·40점을 넘기면 등급별 할인 쿠폰, 레벨 5까지 통과하면 배송비 무료 쿠폰(모두 수업용 가상 쿠폰)을 드려요.': [
      'Score 20, 30 or 40 in one round for a tiered discount coupon, and clear level 5 for free shipping (all virtual coupons for class).',
      '一局超过20·30·40分可获得等级折扣券，通过第5关可获得免运费券（均为课程用虚拟优惠券）。',
      '1回で20・30・40点を超えるとランク別割引クーポン、レベル5までクリアすると送料無料クーポン（すべて授業用の仮想クーポン）をプレゼント。'],
    '게임 하러 가기 →': ['Play the game →', '去玩游戏 →', 'ゲームをする →'],
    '반쪽장터 Half Market': ['Half Market 반쪽장터', '半份市场 Half Market', 'ハーフ市場 Half Market'],
    '디지털창업실무 중간고사 대체 과제용 가상 채널입니다. 실제 판매 및 결제는 이루어지지 않습니다.': [
      'This is a virtual channel made for a Digital Start-up Practice class assignment. No real sales or payments take place.',
      '本频道是"数字创业实务"课程作业用的虚拟频道，不进行实际销售和支付。',
      '「デジタル創業実務」の課題用の仮想チャンネルです。実際の販売・決済は行われません。'],
    '대표 이미지는 ChatGPT로 생성한 AI 이미지입니다. 보관법 참고: 농림축산식품부 농식품정보누리 안내 정리글(육아크루, 2026.10.29).': [
      'Images are AI-generated with ChatGPT. Storage tips based on a summary of Korea\'s Ministry of Agriculture food information guide (Yukacrew, 2026.10.29).',
      '图片为ChatGPT生成的AI图片。保存方法参考：韩国农林畜产食品部农食品信息指南整理文（育儿Crew，2026.10.29）。',
      '画像はChatGPTで生成したAI画像です。保存方法の参考：韓国農林畜産食品部の農食品情報案内のまとめ記事（育児クルー、2026.10.29）。'],
    '선택한 상품': ['Selected item', '已选商品', '選択した商品'],
    '장바구니에 담기': ['Add to cart', '加入购物车', 'カートに入れる'],
    '바로 구매': ['Buy now', '立即购买', '今すぐ購入'],
    '취소': ['Cancel', '取消', 'キャンセル'],
    '장바구니에 담았습니다': ['Added to cart', '已加入购物车', 'カートに入れました'],
    '닫기': ['Close', '关闭', '閉じる'],
    '삭제': ['Remove', '删除', '削除'],
    '장바구니가 비어 있어요.': ['Your cart is empty.', '购物车是空的。', 'カートは空です。'],
    '상품 금액': ['Subtotal', '商品金额', '商品金額'],
    '배송비': ['Shipping', '运费', '送料'],
    '무료': ['Free', '免费', '無料'],
    '결제 금액': ['Total', '支付金额', 'お支払い金額'],
    '결제하기': ['Checkout', '去结算', '購入手続きへ'],
    '결제': ['Payment', '支付', 'お支払い'],
    '이전으로': ['Back', '返回', '戻る'],
    '주문 상품': ['Order items', '订单商品', '注文商品'],
    '결제 수단': ['Payment method', '支付方式', 'お支払い方法'],
    '무통장입금': ['Bank transfer', '银行转账', '銀行振込'],
    '카드 결제': ['Card', '刷卡支付', 'カード決済'],
    '휴대폰 결제': ['Mobile', '手机支付', '携帯決済'],
    '은행': ['Bank', '银行', '銀行'],
    '농협': ['NongHyup', '农协银行', '農協銀行'],
    '계좌번호': ['Account no.', '账号', '口座番号'],
    '복사': ['Copy', '复制', 'コピー'],
    '복사됨': ['Copied', '已复制', 'コピー済み'],
    '예금주': ['Account holder', '户名', '口座名義'],
    '입금자명': ['Depositor name', '汇款人姓名', '振込名義'],
    '입금 완료': ['I have paid', '已汇款', '振込完了'],
    '입금하실 분 이름': ['Name of the person paying', '汇款人姓名', '振込される方のお名前'],
    '입금자명을 입력해 주세요': ['Please enter the depositor name', '请输入汇款人姓名', '振込名義を入力してください'],
    '신용·체크카드로 결제합니다. 결제하기를 누르면 카드 결제가 진행됩니다.': [
      'Pay by credit or debit card. Card payment starts when you press Pay.',
      '使用信用卡或借记卡支付。点击支付后将进行刷卡支付。',
      'クレジット・デビットカードで支払います。支払うを押すとカード決済が始まります。'],
    '휴대폰 소액결제로 결제합니다. 결제하기를 누르면 휴대폰 인증이 진행됩니다.': [
      'Pay with mobile carrier billing. Phone verification starts when you press Pay.',
      '使用手机小额支付。点击支付后将进行手机验证。',
      '携帯キャリア決済で支払います。支払うを押すと携帯認証が始まります。'],
    '주문이 접수되었습니다': ['Your order has been placed', '订单已提交', 'ご注文を受け付けました'],
    '필요한 만큼만 사는 장보기.': ['Grocery shopping for just what you need.', '只买需要的量。', '必要な分だけ買う買い物。'],
    '소분 · 소포장 · 보관 팁.': ['Portioning · small packs · storage tips.', '分装 · 小包装 · 保存小贴士。', '小分け · 少量パック · 保存のコツ。'],
    '대용량은 다 못 먹고, 소량은 비싸 보입니다.': ['Big packs go uneaten, small ones look pricey.', '大包装吃不完，小包装又显得贵。', '大容量は食べきれず、少量は割高に見えます。'],
    '필요한 만큼을 기준으로 장보는 법을 다룹니다.': ['We show how to shop by what you actually need.', '我们介绍以需要量为标准的购物方法。', '必要な分を基準にした買い方を紹介します。'],
    '장을 보면 늘 남겨서 버리는': ['People who always end up throwing food away —', '买菜总是剩下扔掉的', '買い物をするといつも余らせて捨ててしまう'],
    '자취 1~3년 차 20대 1인 가구': ['20-somethings living alone for 1–3 years', '独居1~3年的20多岁单身人士', 'ひとり暮らし1〜3年目の20代'],
    '한 번에 한 품목만': ['One item at a time', '一次只讲一种食材', '一度にひと品目だけ'],
    '사는 법 · 보관법 · 남은 반쪽 활용까지 한 세트': ['How to buy · store · use the other half, all in one set', '购买 · 保存 · 剩下一半的用法，一套搞定', '買い方 · 保存法 · 残り半分の活用までワンセット'],
    '훈계 없는 담백한 톤': ['A plain tone, no lecturing', '不说教的简洁语气', 'お説教なしのあっさりトーン'],
    '심지를 도려내고 젖은 키친타월을 채운 뒤': ['Cut out the core, fill it with a damp paper towel,', '挖掉菜心，塞入湿厨房纸，', '芯をくり抜き、濡らしたキッチンペーパーを詰めて'],
    '랩으로 감싸 냉장 보관.': ['wrap it and refrigerate.', '用保鲜膜包好冷藏保存。', 'ラップで包み冷蔵保存。'],
    '반쪽장터 — 딱 필요한 만큼만.': ['Half Market — just what you need.', '半份市场——只要刚好需要的量。', 'ハーフ市場 — 必要な分だけ。'],
    '반쪽으로 사는': ['3 ways to buy', '买一半的', '半分で買う'],
    '3가지 방법': ['by the half', '3种方法', '3つの方法'],
    '한 판에 20 · 30 · 40점을 넘기면 등급별 할인 쿠폰,': ['Score 20 · 30 · 40 in one round for a tiered discount coupon,', '一局超过20 · 30 · 40分可获得等级折扣券，', '1回で20 · 30 · 40点を超えるとランク別割引クーポン、'],
    '레벨 3까지 통과하면 배송비 무료 쿠폰을 드려요.': ['and clear level 3 for a free-shipping coupon.', '通过第3关还可获得免运费券。', 'レベル3までクリアすると送料無料クーポンをプレゼント。'],
    '모든 쿠폰은 수업용 가상 쿠폰입니다': ['All coupons are virtual coupons for class', '所有优惠券均为课程用虚拟优惠券', 'すべて授業用の仮想クーポンです'],
    '디지털창업실무 중간고사 대체 과제용 가상 채널입니다.': ['This is a virtual channel made for a Digital Start-up Practice class assignment.', '本频道是"数字创业实务"课程作业用的虚拟频道。', '「デジタル創業実務」の課題用の仮想チャンネルです。'],
    '실제 판매 및 결제는 이루어지지 않습니다.': ['No real sales or payments take place.', '不进行实际销售和支付。', '実際の販売・決済は行われません。'],
    '대표 이미지는 ChatGPT로 생성한 AI 이미지입니다.': ['Images are AI-generated with ChatGPT.', '图片为ChatGPT生成的AI图片。', '画像はChatGPTで生成したAI画像です。'],
    '보관법 참고: 농림축산식품부 농식품정보누리 안내 정리글(육아크루, 2026.10.29).': ['Storage tips based on a summary of Korea\'s Ministry of Agriculture food information guide (Yukacrew, 2026.10.29).', '保存方法参考：韩国农林畜产食品部农食品信息指南整理文（育儿Crew，2026.10.29）。', '保存方法の参考：韓国農林畜産食品部の農食品情報案内のまとめ記事（育児クルー、2026.10.29）。'],
    '대용량은 다 못 먹고,': ['Big packs go uneaten,', '大包装吃不完，', '大容量は食べきれず、'],
    '소량은 비싸 보입니다.': ['small ones look pricey.', '小包装又显得贵。', '少量は割高に見えます。'],
    '필요한 만큼을 기준으로': ['We show how to shop', '我们介绍以需要量为标准的', '必要な分を基準にした'],
    '장보는 법을 다룹니다.': ['by what you actually need.', '购物方法。', '買い方を紹介します。'],
    '심지를 도려내고': ['Cut out the core,', '挖掉菜心，', '芯をくり抜き、'],
    '젖은 키친타월을 채운 뒤': ['fill it with a damp paper towel,', '塞入湿厨房纸，', '濡らしたキッチンペーパーを詰めて'],
    '사는 법 · 보관법부터': ['From how to buy and store', '从购买、保存方法', '買い方 · 保存法から'],
    '남은 반쪽 활용까지 한 세트': ['to using the other half, all in one set', '到剩下一半的用法，一套搞定', '残り半分の活用までワンセット'],
    '시든 채소와 폭탄, 전남친을 피해': ['Dodge wilted veggies, bombs and the ex —', '避开蔫菜、炸弹和前男友，', 'しなびた野菜、爆弾、元カレをよけて、'],
    '반쪽이만 골라 잡으세요.': ['catch only the Banjjogi!', '只抓半半！', 'バンチョギだけをつかまえよう！'],
    '반쪽장터 브랜드 영상': ['Half Market brand film', '半份市场品牌视频', 'ハーフ市場 ブランド動画'],
    '수업용 가상 결제예요.': ['This is a virtual payment for class.', '这是课程用虚拟支付。', '授業用の仮想決済です。'],
    '실제 카드·휴대폰 정보는 입력하지 마세요.': ['Do not enter real card or phone details.', '请勿输入真实的银行卡或手机信息。', '実際のカード・携帯情報は入力しないでください。'],
    '테스트 정보로 채우기': ['Fill with test info', '填入测试信息', 'テスト情報を入力'],
    '입금 기한': ['Pay by', '汇款期限', '振込期限'],
    '현금영수증': ['Cash receipt', '现金收据', '現金領収証'],
    '신청 안 함': ['None', '不申请', '申請しない'],
    '소득공제': ['Income deduction', '所得扣除', '所得控除'],
    '지출증빙': ['Business expense', '支出凭证', '支出証憑'],
    '사업자등록번호 10자리': ['10-digit business number', '10位营业执照号', '事業者登録番号10桁'],
    '휴대폰 번호': ['Mobile number', '手机号码', '携帯番号'],
    '카드사': ['Card issuer', '发卡行', 'カード会社'],
    '카드 번호': ['Card number', '卡号', 'カード番号'],
    '유효기간': ['Expiry', '有效期', '有効期限'],
    '카드 뒷면 3자리': ['3 digits on back', '卡背面3位', '裏面の3桁'],
    '할부': ['Installments', '分期', '分割払い'],
    '일시불': ['Single payment', '一次付清', '一括払い'],
    '일시불 (5만 원 이상부터 할부 가능)': ['Single payment (installments from ₩50,000)', '一次付清（满5万韩元可分期）', '一括払い（5万ウォン以上で分割可）'],
    '통신사': ['Carrier', '运营商', '通信会社'],
    '알뜰폰': ['MVNO', '虚拟运营商', '格安SIM'],
    '인증번호 받기': ['Get code', '获取验证码', '認証番号を受け取る'],
    '재전송': ['Resend', '重新发送', '再送信'],
    '인증번호': ['Verification code', '验证码', '認証番号'],
    '6자리 숫자': ['6 digits', '6位数字', '6桁の数字'],
    '📩 [가상 문자] 반쪽장터 인증번호는': ['📩 [Virtual SMS] Your Half Market code is', '📩 [虚拟短信] 半份市场验证码为', '📩 [仮想SMS] ハーフ市場の認証番号は'],
    '입니다.': ['.', '。', 'です。'],
    '✓ 휴대폰 인증 완료': ['✓ Phone verified', '✓ 手机验证完成', '✓ 携帯認証完了'],
    '주문 내용을 확인했으며, 결제 진행에 동의합니다. (필수)': ['I have checked my order and agree to proceed with payment. (Required)', '我已确认订单内容并同意付款。（必选）', '注文内容を確認し、決済に同意します。（必須）'],
    '카드사 승인 요청 중…': ['Requesting card approval…', '正在请求发卡行授权…', 'カード会社に承認リクエスト中…'],
    '통신사 결제 승인 중…': ['Requesting carrier approval…', '正在请求运营商授权…', '通信会社の承認中…'],
    '주문 접수 중…': ['Placing your order…', '正在提交订单…', '注文を受付中…'],
    '창을 닫지 말고 잠시만 기다려 주세요': ['Please wait — do not close this window', '请勿关闭窗口，稍等片刻', 'ウィンドウを閉じずにお待ちください'],
    '결제가 완료되었습니다': ['Payment complete', '支付完成', '決済が完了しました'],
    '곧 상품을 준비해서 보내 드릴게요.': ["We'll prepare and ship your order soon.", '我们会尽快备货发货。', 'まもなく商品を準備して発送します。'],
    '이번 달 휴대폰 요금에 함께 청구돼요. (가상)': ["It will be added to this month's phone bill. (virtual)", '将计入本月话费。（虚拟）', '今月の携帯料金と一緒に請求されます。（仮想）'],
    '주문번호': ['Order no.', '订单号', '注文番号'],
    '입금 계좌': ['Account', '汇款账户', '振込口座'],
    '입금 금액': ['Amount due', '汇款金额', '振込金額'],
    '승인번호': ['Approval no.', '授权号', '承認番号'],
    '무통장입금 (입금 대기)': ['Bank transfer (awaiting payment)', '银行转账（等待汇款）', '銀行振込（入金待ち）'],
    '수업용 가상 결제로 실제 결제·발송은 이루어지지 않습니다.': ['Virtual payment for class — no real payment or shipping takes place.', '课程用虚拟支付，不会实际扣款或发货。', '授業用の仮想決済のため、実際の決済・発送は行われません。'],
    '신한': ['Shinhan', '新韩', '新韓'], 'KB국민': ['KB Kookmin', 'KB国民', 'KB国民'], '삼성': ['Samsung', '三星', 'サムスン'], '현대': ['Hyundai', '现代', '現代'],
    '롯데': ['Lotte', '乐天', 'ロッテ'], '하나': ['Hana', '韩亚', 'ハナ'], '우리': ['Woori', '友利', 'ウリ'], 'NH농협': ['NH NongHyup', 'NH农协', 'NH農協'],
    '카드사를 선택해 주세요': ['Please choose a card issuer', '请选择发卡行', 'カード会社を選択してください'],
    '카드 번호 16자리를 입력해 주세요': ['Please enter the 16-digit card number', '请输入16位卡号', 'カード番号16桁を入力してください'],
    '가상 결제라 테스트 카드 번호만 쓸 수 있어요': ['Only the test card number works in this virtual payment', '虚拟支付仅可使用测试卡号', '仮想決済のためテストカード番号のみ使えます'],
    '유효기간을 확인해 주세요': ['Please check the expiry date', '请检查有效期', '有効期限を確認してください'],
    'CVC 3자리를 입력해 주세요': ['Please enter the 3-digit CVC', '请输入3位CVC', 'CVC 3桁を入力してください'],
    '휴대폰 인증을 먼저 해 주세요': ['Please verify your phone first', '请先完成手机验证', '先に携帯認証をしてください'],
    '결제 동의에 체크해 주세요': ['Please check the payment agreement', '请勾选同意付款', '決済同意にチェックしてください'],
    '통신사를 선택해 주세요': ['Please choose a carrier', '请选择运营商', '通信会社を選択してください'],
    '휴대폰 번호를 확인해 주세요': ['Please check the phone number', '请检查手机号码', '携帯番号を確認してください'],
    '인증번호를 보냈어요 (가상 문자)': ['Code sent (virtual SMS)', '验证码已发送（虚拟短信）', '認証番号を送りました（仮想SMS）'],
    '인증 시간이 지났어요. 다시 받아 주세요': ['Time expired. Please request a new code', '验证已超时，请重新获取', '時間切れです。再度受け取ってください'],
    '인증번호가 맞지 않아요': ['The code does not match', '验证码不正确', '認証番号が違います'],
    '휴대폰 인증이 완료됐어요': ['Phone verified', '手机验证完成', '携帯認証が完了しました'],
    '테스트 정보를 채웠어요': ['Test info filled in', '已填入测试信息', 'テスト情報を入力しました'],
    '현금영수증 휴대폰 번호를 확인해 주세요': ['Please check the cash-receipt phone number', '请检查现金收据手机号', '現金領収証の携帯番号を確認してください'],
    '사업자등록번호 10자리를 입력해 주세요': ['Please enter the 10-digit business number', '请输入10位营业执照号', '事業者登録番号10桁を入力してください'],
    '쿠폰': ['Coupon', '优惠券', 'クーポン'],
    '아직 받은 쿠폰이 없어요. 반쪽이 잡기 게임에서 쿠폰을 받아 보세요.': ["No coupons yet. Get one from the Catch the Banjjogi game.", '还没有优惠券。去"抓半半"游戏领取吧。', 'まだクーポンがありません。バンチョギゲームでもらいましょう。'],
    '쿠폰 코드 입력': ['Enter coupon code', '输入优惠码', 'クーポンコードを入力'],
    '적용': ['Apply', '使用', '適用'],
    '적용하기': ['Apply', '使用', '適用する'],
    '적용됨 ✓': ['Applied ✓', '已使用 ✓', '適用済み ✓'],
    'BRONZE 10% 할인': ['BRONZE 10% off', 'BRONZE 九折', 'BRONZE 10%オフ'],
    'SILVER 15% 할인': ['SILVER 15% off', 'SILVER 八五折', 'SILVER 15%オフ'],
    'GOLD 20% 할인': ['GOLD 20% off', 'GOLD 八折', 'GOLD 20%オフ'],
    '배송비 무료': ['Free shipping', '免运费', '送料無料'],
    '없는 쿠폰 코드예요': ['That coupon code does not exist', '优惠码不存在', '存在しないクーポンコードです'],
    '이미 사용한 쿠폰이에요': ['This coupon has already been used', '该优惠券已使用', 'このクーポンは使用済みです'],
    '배송비가 이미 무료예요': ['Shipping is already free', '已经免运费了', '送料はすでに無料です'],
    '쿠폰을 적용했어요': ['Coupon applied', '已使用优惠券', 'クーポンを適用しました'],
    '확인': ['OK', '确定', 'OK']
  };

  // 숫자가 들어가는 문장
  var P = [
    [/^사용 가능한 쿠폰 (\d+)장$/, ['$1 coupon(s) available', '可用优惠券 $1 张', '使えるクーポン $1枚']],
    [/^쿠폰 \((.+)\)$/, ['Coupon ($1)', '优惠券（$1）', 'クーポン（$1）']],
    [/^(.+) \(-(₩[\d,]+)\)$/, ['$1 (-$2)', '$1（-$2）', '$1（-$2）']],
    [/^(₩[\d,]+) 주문하기$/, ['Order $1', '下单 $1', '$1 を注文']],
    [/^(.+)님, 입금이 확인되면 바로 보내 드릴게요\.$/, ["$1, we'll ship as soon as your payment arrives.", '$1，确认到账后立即发货。', '$1様、入金確認後すぐに発送します。']],
    [/^(\d+)월 (\d+)일 23:59까지$/, ['by 23:59, $1/$2', '$1月$2日 23:59前', '$1月$2日 23:59まで']],
    [/^(\d+) \(가상\)$/, ['$1 (virtual)', '$1（虚拟）', '$1（仮想）']],
    [/^(신한|KB국민|삼성|현대|롯데|하나|우리|NH농협)카드 \*\*\*\* (\d{4})$/, ['$1 card **** $2', '$1卡 **** $2', '$1カード **** $2']],
    [/^휴대폰 (.+) (\d{3}-\*{4}-\d{4})$/, ['Phone $1 $2', '手机 $1 $2', '携帯 $1 $2']],
    [/^농협 ([\d-]+)$/, ['NongHyup $1', '农协银行 $1', '農協銀行 $1']],
    [/^(₩[\d,]+) 결제하기$/, ['Pay $1', '支付 $1', '$1 を支払う']],
    [/^(₩[\d,]+) 결제가 완료되었습니다\. 곧 발송됩니다\.$/, [
      'Payment of $1 is complete. Your order will ship soon.', '已完成 $1 的支付，即将发货。', '$1 のお支払いが完了しました。まもなく発送します。']],
    [/^(.+)님, (₩[\d,]+) 입금 확인 후 발송됩니다\.$/, [
      '$1, we\'ll ship once we confirm your $2 payment.', '$1，确认 $2 到账后发货。', '$1様、$2 のご入金確認後に発送します。']]
  ];

  var lang = 'ko';
  try { lang = localStorage.getItem('banjjokLang') || 'ko'; } catch (e) {}
  if (!LANGS.some(function (l) { return l.code === lang; })) lang = 'ko';

  var norm = function (t) { return t.replace(/\s+/g, ' ').trim(); };

  function translate(ko) {
    if (lang === 'ko') return null;
    var i = { en: 0, zh: 1, ja: 2 }[lang];
    var k = norm(ko);
    if (!k) return null;
    if (D[k]) return D[k][i];
    var s = k.replace(/([\d,]+)원/g, '₩$1');
    for (var j = 0; j < P.length; j++) {
      var m = s.match(P[j][0]);
      if (m) return P[j][1][i].replace(/\$(\d)/g, function (_, d) { var g = m[d]; return D[g] ? D[g][i] : g; });
    }
    if (s !== k && !/[가-힣]/.test(s)) return s; // "9,900원" 같은 가격
    return null;
  }

  var rec = new WeakMap(); // 텍스트 노드 → { ko: 원문, out: 마지막으로 넣은 글 }

  function doText(n) {
    var p = n.parentElement;
    if (!p || p.closest('script,style,template,#lang-slot')) return;
    var cur = n.nodeValue;
    var r = rec.get(n);
    if (!r || cur !== r.out) { r = { ko: cur, out: cur }; rec.set(n, r); }
    var t = translate(r.ko);
    var want = t == null ? r.ko : (r.ko.match(/^\s*/)[0] + t + r.ko.match(/\s*$/)[0]);
    if (cur !== want) { r.out = want; n.nodeValue = want; }
  }
  function doPlaceholder(el) {
    if (!el.hasAttribute('data-ko-ph')) el.setAttribute('data-ko-ph', el.getAttribute('placeholder'));
    var ko = el.getAttribute('data-ko-ph');
    var t = translate(ko);
    var want = t == null ? ko : t;
    if (el.getAttribute('placeholder') !== want) el.setAttribute('placeholder', want);
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.hasAttribute && root.hasAttribute('placeholder')) doPlaceholder(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var n; while ((n = w.nextNode())) doText(n);
    root.querySelectorAll && root.querySelectorAll('[placeholder]').forEach(doPlaceholder);
  }

  var KO_TITLE = document.title;
  var TITLES = { en: 'Half Market', zh: '半份市场 Half Market', ja: 'ハーフ市場 Half Market' };

  function applyAll() {
    document.documentElement.lang = LANGS.filter(function (l) { return l.code === lang; })[0].html;
    document.title = lang === 'ko' ? KO_TITLE : TITLES[lang];
    document.documentElement.classList.toggle('lang-cjk', lang === 'zh' || lang === 'ja');
    walk(document.body);
  }

  var obs = new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') { if (m.target.hasAttribute('placeholder') && !m.target.hasAttribute('data-ko-ph')) doPlaceholder(m.target); }
      else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
    }
    mountPicker();
    revealSetup();
    hsEnsure();
    adVideo();
  });

  // ── 언어 선택 버튼 ──
  function mountPicker() {
    var slot = document.getElementById('lang-slot');
    if (!slot || slot.querySelector('select')) return;
    var sel = document.createElement('select');
    sel.setAttribute('aria-label', 'Language');
    LANGS.forEach(function (l) {
      var o = document.createElement('option');
      o.value = l.code; o.textContent = l.label;
      if (l.code === lang) o.selected = true;
      sel.appendChild(o);
    });
    slot.appendChild(sel);
  }

  // ── 스크롤하면 부드럽게 나타나기 ──
  var io = ('IntersectionObserver' in window) && !matchMedia('(prefers-reduced-motion: reduce)').matches
    ? new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } });
      }, { threshold: 0.12 })
    : null;
  function revealSetup() {
    if (!io) return;
    document.querySelectorAll('#about > div > *, #how > *, #shop > div > *, #cards > *, #game > div > *').forEach(function (el) {
      if (el.classList.contains('rv')) return;
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) return; // 첫 화면에 보이는 건 그대로
      el.classList.add('rv');
      io.observe(el);
    });
  }

  // 페이지가 다시 그려져도 동작하도록 문서 전체에서 변경을 받음
  document.addEventListener('change', function (e) {
    var sel = e.target;
    if (!sel.matches || !sel.matches('#lang-slot select')) return;
    lang = sel.value;
    try { localStorage.setItem('banjjokLang', lang); } catch (e2) {}
    applyAll();
  });

  function start() {
    applyAll();
    hsShow(0);
    hsTimer();
    adVideo();
    mountPicker();
    revealSetup();
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });
  }

  // ── 첫 화면 사진 슬라이드: 3.5초마다 자동, 화살표·점·밀어서 직접 넘기기 ──
  var SLIDE_MS = 3500;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hs = { i: 0, t: null };
  function hsShow(i) {
    var el = document.querySelector('.hero-show');
    if (!el) return;
    var imgs = el.querySelectorAll('img');
    if (!imgs.length) return;
    hs.i = ((i % imgs.length) + imgs.length) % imgs.length;
    el.classList.add('js');
    imgs.forEach(function (im, k) { im.classList.toggle('on', k === hs.i); });
    el.querySelectorAll('.hero-dots button').forEach(function (d, k) {
      d.classList.toggle('on', k === hs.i);
      d.setAttribute('aria-current', k === hs.i ? 'true' : 'false');
    });
  }
  function hsEnsure() {
    var el = document.querySelector('.hero-show');
    if (el && !el.querySelector('img.on')) hsShow(hs.i);
  }
  function hsTimer() {
    clearInterval(hs.t);
    // 휴대폰 '동작 줄이기' 설정과 상관없이 항상 자동으로 넘어감
    hs.t = setInterval(function () { if (!document.hidden) hsShow(hs.i + 1); }, SLIDE_MS);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) hsTimer(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.hero-show button');
    if (!b) return;
    e.preventDefault();
    if (b.hasAttribute('data-dir')) hsShow(hs.i + Number(b.getAttribute('data-dir')));
    else if (b.hasAttribute('data-i')) hsShow(Number(b.getAttribute('data-i')));
    hsTimer();
  });
  var sx = null, sy = null;
  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.hero-show') && !e.target.closest('button')) { sx = e.clientX; sy = e.clientY; }
  });
  document.addEventListener('pointerup', function (e) {
    if (sx == null) return;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    sx = sy = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { hsShow(hs.i + (dx < 0 ? 1 : -1)); hsTimer(); }
  });
  document.addEventListener('pointercancel', function () { sx = sy = null; });


  // ── 하단 광고 영상: 소리 끄고, 화면에 보일 때만 반복 재생 ──
  var adIO = null;
  function adVideo() {
    var v = document.querySelector('#brand-film video');
    if (!v || v.__ready) return;
    v.__ready = true;
    v.muted = true; v.defaultMuted = true; v.setAttribute('muted', '');
    v.loop = true; v.playsInline = true; v.setAttribute('playsinline', '');
    var tryPlay = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    if ('IntersectionObserver' in window) {
      adIO = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) tryPlay(); else v.pause(); });
      }, { threshold: 0.25 });
      adIO.observe(v);
    } else tryPlay();
  }

  // 홈페이지 화면이 다 만들어진 뒤(data-dc-tpl 생김)에 시작
  var tries = 0;
  (function wait() {
    if (document.querySelector('[data-dc-tpl]') || tries++ > 100) start();
    else setTimeout(wait, 100);
  })();
})();
