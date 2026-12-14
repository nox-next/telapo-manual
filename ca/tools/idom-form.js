/**
 * IDOM様「追加入力フォーム」と同じ項目のGoogleフォームを作るスクリプト
 * 使い方：script.google.com で新しいプロジェクトを作り、このコードを全部貼り付けて
 *         関数「createIdomForm」を実行 → 実行ログに表示されるURLを開く
 * 回答はすべて、一緒に作られるスプレッドシート「IDOM追加入力フォーム 回答管理」に1人1行でたまる
 */
function createIdomFormMain() {
  const form = FormApp.create('追加入力フォーム（IDOM様 選考用）');
  form.setDescription(
    'ジョブテラス採用担当です。IDOM様の選考に必要な内容を、事前にお預かりするためのフォームです。\n' +
    'ご入力いただいた内容は、IDOM様の選考手続きにのみ使用し、それ以外の目的には使用しません。\n' +
    '各項目を入力後、「送信」を押してください。'
  );
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('ご回答ありがとうございました。内容を確認のうえ、担当よりご連絡いたします。');

  // ---------- 同意 ----------
  form.addMultipleChoiceItem()
    .setTitle('個人情報の取り扱いへの同意')
    .setHelpText('ご入力内容（健康状態や賞罰などの確認事項を含みます）を、IDOM様の選考手続きのために使用し、IDOM様へ提供することに同意いただけますか。')
    .setChoiceValues(['同意する'])
    .setRequired(true);

  // ---------- 基本情報 ----------
  form.addPageBreakItem().setTitle('基本情報');
  text(form, 'お名前', true);
  choice(form, '性別をお答えください', ['男性', '女性', '回答しない'], true);
  text(form, '国籍', true);
  text(form, '郵便番号', true);
  text(form, '住所', true, '都道府県');
  text(form, '市区群以降を入力ください', true);
  text(form, '電話番号', true);
  text(form, 'メールアドレス', true);

  // ---------- 学歴 ----------
  form.addPageBreakItem().setTitle('学歴');
  text(form, '進学した高校名を教えてください', true, '※正式名称でお願いいたします。学校名が変わっている場合は変更後のものを記入してください。');
  text(form, '高校の在籍期間を教えてください', true, '例）2015年4月～2018年3月　※該当する方は必須');
  choice(form, '高校を卒業しましたか', ['卒業', '中退', '在学中'], true);
  text(form, '進学した大学名', false, '※該当する方は必須');
  text(form, '在籍期間(大学)', false, '例）2018年4月～2022年3月　※該当する方は必須');
  text(form, '進学した短期大学名', false, '※該当する方は必須');
  text(form, '在籍期間(短期大学)', false, '※該当する方は必須');
  text(form, '進学した専門学校名', false, '※該当する方は必須');
  text(form, '在籍期間(専門学校)', false, '※該当する方は必須');

  // ---------- 職歴 ----------
  form.addPageBreakItem().setTitle('職歴').setHelpText('※直近の職歴から過去に遡る形でご記入ください');
  choice(form, '就業経験について教えてください', ['あり', 'なし'], true);

  form.addSectionHeaderItem().setTitle('現在または直近のご職歴についてご記入ください');
  text(form, '①現職（前職）の会社名', true, '※正式名称で記入してください');
  choice(form, '現職（前職）の雇用形態', EMPLOYMENT, true);
  text(form, '現職(前職)の在籍期間', true, '例）2022年4月～現在　※在籍中の方は退社予定日を教えてください　※未定の方はおおよその予定で教えてください');
  list(form, '現職（前職）の業種', INDUSTRY_1, true);
  choice(form, '現職（前職）の職種', JOB_1, true);
  choice(form, '上記企業で経験をした最も高い役職は', POSITION, true, '※ 一般的な役職に当てはめてお答えください');
  para(form, '現職（前職）でご自身が行っていた業務内容', true, '※可能な限り詳細にご入力ください');
  text(form, '表彰実績', true, '例）新人賞・社長賞など（ない場合は「なし」）');

  const past = [
    ['1つ前のご職歴をご記入ください', '②会社名', '※該当する方は必須', 'ご自身が行っていた業務内容を教えてください'],
    ['2つ前のご職歴をご記入ください', '③会社名', '該当する方は必須', '行っていた業務内容を教えてください'],
    ['3つ前のご職歴をご記入ください', '④会社名', '※直近から4社目の会社名を教えてください（該当する方は必須）', '行っていた業務内容を教えてください'],
    ['4つ前のご職歴をご記入ください', '⑤会社名', '※直近から5社目の会社名をご記入ください。(該当する方は必須)', '行っていた業務内容を教えてください'],
    ['5つ前のご職歴をご記入ください', '⑥会社名', '※直近から6社目の会社名を教えてください（該当する方は必須）', '行っていた業務内容を教えてください'],
  ];
  past.forEach(function (p, i) {
    form.addSectionHeaderItem().setTitle(p[0]).setHelpText('※直近の職歴から過去に遡る形でご記入ください');
    text(form, p[1], false, p[2] + '　例）株式会社IDOM');
    choice(form, '雇用形態（' + p[1].charAt(0) + '）', EMPLOYMENT, false, '※該当する方は必須');
    text(form, '在籍期間（' + p[1].charAt(0) + '）', false, '例）2018年4月～2020年3月　※該当する方は必須');
    list(form, '業種（' + p[1].charAt(0) + '）', INDUSTRY_2, false, '※該当する方は必須');
    choice(form, '職種（' + p[1].charAt(0) + '）', JOB_2, false, '※該当する方は必須');
    choice(form, '上記企業で経験をした最も高い役職は（' + p[1].charAt(0) + '）', POSITION, false, i === 0 ? '※ 一般的な役職に当てはめてお答えください' : '');
    para(form, p[3] + '（' + p[1].charAt(0) + '）', false, '※該当する方は必須');
    choice(form, '表彰実績（' + p[1].charAt(0) + '）', ['あり', 'なし'], false);
  });
  para(form, '上記以前の経歴がある場合は記述式でご記入ください', false, '例）株式会社IDOM(2000年~2005年)、有限会社Gulliver(2005年~2008年)');
  text(form, 'これまでの経験職種について教えてください', true);
  text(form, '職歴の中で営業職経験年数を合算で教えてください', true, '※ここでの営業職の経験とは、契約書の取り交わしを必要とするものとします');

  // ---------- 現在状況 ----------
  form.addPageBreakItem().setTitle('現在状況');
  form.addDateItem().setTitle('入社可能日について教えてください').setRequired(true);
  choice(form, '【運転免許】', ['普通自動車免許（AT限定）', '普通自動車免許（MT）', '取得予定', 'なし'], true);
  choice(form, '希望する通勤方法について教えてください', ['自家用車', '公共交通機関', '徒歩・自転車'], true, '※車検不適合車・バイク通勤 不可');
  choice(form, '※自家用車の場合の名義', ['本人所有', '配偶者、一親等（親／子）', 'その他所有者'], false);
  choice(form, '現在の婚姻状況について教えてください', ['既婚', '未婚'], true);
  text(form, '扶養人数について教えてください', true, '例）妻 1人・子供3人（8歳、3歳、0歳）※年齢も併せてお答えください ※お子様の年齢については、子供手当の支給対象に該当するかを確認するために入力をお願いします ※扶養人数がいない場合は「なし」と入力をお願いします');
  choice(form, 'お住まいは以下のどちらにあてはまりますか', ['持ち家', '賃貸', '実家', '社宅・寮'], true, '※ 面接内で社宅使用有無を確認させていただく場合があります');
  choice(form, '初期配属含め、現住所からの転勤が可能ですか', ['可能', '条件付きで可能', '不可'], true);
  para(form, '「条件付きで可能」「不可」と答えた方へ', false, '※ ご入社後の配属を決定する上で考慮すべき点があればご入力ください');
  para(form, '健康状態について教えてください', true,
    '※今後の配属先や働き方の考慮の為にご質問させていただいております。\n' +
    '現在治療中・通院中のもの、過去の疾病等（精神疾患含む）が原因により1週間以上に渡り治療やお休みをされたこと、または報告しておくべき主だった病気等をご記入ください（該当しない場合は「なし」と記入）\n※選考の合否には関係ありません。');
  choice(form, '服用中のお薬や通院の必要はございますか', ['ある', 'ない'], true,
    '※ 現在治療中・通院中のもの、過去の疾病等（精神疾患含む）で1ヶ月以上の長期間に渡り薬の服用が必要な方\n※選考の合否には関係ありません。今後の配属先や働き方の為にご質問させていただいております。');
  text(form, '直近の税込年収を教えてください', true, '例）350万円');
  text(form, 'ご希望の税込年収を教えてください', true, '例）450万円');

  // ---------- 確認事項 ----------
  form.addPageBreakItem().setTitle('確認事項');
  text(form, '賞罰', true, '※過去に受けた賞罰や刑事罰、あるいは過去に自己破産や債務整理・任意整理をされた方はご記入ください。（該当しない場合は「なし」と記入）※選考の合否には関係ありません');
  text(form, '過去の職歴', true, '※過去に受けた懲戒解雇、あるいは金銭トラブルなどある方はご記入ください（該当しない場合は「なし」と記入）※選考の合否には関係ありません');
  choice(form, '自動車業務で身体的・精神的問題はございませんか', ['問題ない', '問題がある'], true);
  choice(form, '身体にタトゥーや刺青などはございませんか？', ['ない', 'ある'], true);
  choice(form, '会社の指定銀行口座を開設は問題ございませんか？', ['問題ない', '問題がある'], true, '経費精算等のため');
  choice(form, '弊社では副業ができませんがご了承いただけますか', ['了承する', '了承しない'], true);
  choice(form, '指示された医療機関または産業医による診断を受診確認', ['問題ない', '問題がある'], true, '健康診断や病院検査など会社が必要と判断した場合、指示された医療機関または産業医による診断を受診いただきますが問題ございませんか？');
  choice(form, '入社前健康診断は、全て自費実施し、指定項目を受診', ['問題ない', '問題がある'], true, '入社前健康診断は、全て自費にて実施し、指定項目を受診いただきますが問題ございませんか？');
  choice(form, '「保険募集人資格」を取得いただきます', ['問題ない', '問題がある'], true, '※費用は初回のみ会社負担で受験可能です');
  choice(form, '選考の一環として第三者機関にて前歴照会の可能性あり', ['同意する', '同意しない'], true, '応募者の皆様の経歴や資格の確認を行い、より公平で適正な採用を目指すためのものです。ご理解とご協力をお願い致します。');

  // ---------- アンケート ----------
  form.addPageBreakItem().setTitle('アンケート');
  choice(form, '「採用サイト」はご覧になったことはありますか', ['ある', 'ない'], true, '【採用サイト】https://idom-inc.com/recruit/');
  text(form, '弊社「採用サイト」はどこで（きっかけ）知りましたか', true);
  choice(form, '「SNSｱｶｳﾝﾄ」はご覧になったことはありますか', ['ある', 'ない'], true, '【YouTube】https://www.youtube.com/@IDOM-nv3nj/videos\n【Instagram】https://www.instagram.com/idom_recruit/\n【X】https://x.com/idom_saiyopr');
  choice(form, '「SNSｱｶｳﾝﾄ」を見たことがありますでしょうか', ['ある', 'ない'], true);
  text(form, '弊社「SNS」はどこで（きっかけ）知りましたか', true);
  choice(form, '就職活動している際、どのように求人を探していますか', ['求人サイト', '転職エージェント', 'SNS', '企業の採用サイト', '知人の紹介', 'その他'], true, '※最も活用している手段を選択ください（1つ）');
  para(form, '選考の中で「特に知りたいこと」を教えてください', true, '※知りたいこと=企業選びで重要視していること');
  para(form, '面接官に聞きたい事、気になっている事', true, '例_入社後どのように評価されるのか、どのような社員が多いのかなど');
  form.addSectionHeaderItem()
    .setTitle('顔写真(証明写真)について')
    .setHelpText('顔写真は、担当者から別途ご案内する方法でお送りください。\n・スマートフォンにより撮影した画像（私服可）で結構です\n・撮影後3カ月以内、正面上三分身写真を目安に撮影ください(スナップ写真等はご遠慮ください）\n・ファイル形式は、.jpg、.jpeg、.pngのみとなります');

  // ---------- 回答をスプレッドシートに自動でためる ----------
  const ss = SpreadsheetApp.create('IDOM追加入力フォーム 回答管理');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('回答用URL（求職者に送る）：' + form.getPublishedUrl());
  Logger.log('フォームの編集URL：' + form.getEditUrl());
  Logger.log('回答管理スプレッドシート：' + ss.getUrl());
}

// ---------- 選択肢（IDOM様フォームと同じもの） ----------
const EMPLOYMENT = ['正社員', '契約社員', '派遣社員', '公務員', '代表（役員）取締役', '個人事業主(フリーランス)', 'パート・アルバイト'];
const INDUSTRY_1 = ['農業・林業・漁業', '鉱業・採石業', '建設業', '製造業', '電気・ガス・熱供給・水道業', '情報通信業', '運輸業・郵便業', '卸売業・小売業', '金融業・保険業', '不動産業・物品賃貸業', 'サービス業（宿泊・飲食・サービス・娯楽など）', '宿泊業・飲食サービス業・娯楽業', '医療・福祉', '公務（他に分類されるものを除く）', 'その他'];
const INDUSTRY_2 = ['農業・林業・漁業', '鉱業・採石業', '建設業', '製造業', '電気・ガス・熱供給・水道業', '情報通信業', '運輸業・郵便業', '卸売業・小売業', '金融業・保険業', '不動産業・物品賃貸業', 'サービス業(宿泊・飲食・サービス・娯楽など)', '医療・福祉', '公務', 'その他'];
const JOB_1 = ['営業職', '接客業・販売業', '事務職', '技術職・クリエイティブ職', '公務職（公共サービス）', '専門職・教育職', '物流・運輸職', 'その他'];
const JOB_2 = ['営業職', '接客・販売職', '事務職', '技術職・クリエイティブ職', '公務職(公共サービス)', '専門職・教育職', '物流・運輸職', 'その他'];
const POSITION = ['役職なし', '主任', '店長', '係長', '課長', '次長', '部長', '役員', 'その他', '事業場管理責任者', '主任技術者', '正検査員', '工場長', '工程管理'];

// ---------- 部品 ----------
function text(form, title, required, help) {
  const it = form.addTextItem().setTitle(title).setRequired(!!required);
  if (help) it.setHelpText(help);
  return it;
}
function para(form, title, required, help) {
  const it = form.addParagraphTextItem().setTitle(title).setRequired(!!required);
  if (help) it.setHelpText(help);
  return it;
}
function choice(form, title, values, required, help) {
  const it = form.addMultipleChoiceItem().setTitle(title).setChoiceValues(values).setRequired(!!required);
  if (help) it.setHelpText(help);
  return it;
}
function list(form, title, values, required, help) {
  const it = form.addListItem().setTitle(title).setChoiceValues(values).setRequired(!!required);
  if (help) it.setHelpText(help);
  return it;
}
