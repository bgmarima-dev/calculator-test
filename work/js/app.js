// HTMLから必要なパーツをJavaScriptに持ってくる
document.addEventListener('DOMContentLoaded', () => {


    // 数字が表示される欄　displayというidの要素を取得
    const display = document.getElementById('display');

    // querySelectorAllとはHTMLの中から複数の要素を探して取ってくる関数
    // querySelectorとはHTMLの中から1つの要素を探して取ってくる関数

    // 数字ボタン
    const numberButtons = document.querySelectorAll('.number');
    // +-*/ボタン
    const operatorButtons = document.querySelectorAll('.operator');
    // Cボタン
    const clearButton = document.querySelector('.clear');
    // ＝ボタン
    const equalsButton = document.querySelector('.equals');

    // 数字ボタンがクリックされたら数字の要素を取り出してdisplayの中に追加する
    // forEach配列を1個ずつ取り出して処理する　どの数字を押されても同じ処理をつける
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            display.value += button.dataset.number;
        });
    });

    // 演算子（+ - * /）ボタンが押されたとき　連続で押しても正しい式にする
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 直前の文字を確認する　slice(-1)は一番最後の文字を取り出す
            const lastChar = display.value.slice(-1);
            // 直前が演算子の場合は置き換え　includesは「その中に含まれているか」という意味
            // slice(0, -1)→最後の1文字を消して、新しい演算子に置き換える
            if (['+', '-', '*', '/'].includes(lastChar)) {
                display.value = display.value.slice(0, -1) + button.dataset.operator;
            } else {
                // 直前が数字だった場合置き返せずに数字を追加
                display.value += button.dataset.operator;
            }
        });
    });

    // Cボタンが押されたらdisplayの表示を空にする
    clearButton.addEventListener('click', () => {
        display.value = '';
    });

    // =ボタン　try〜catchエラーが起きても止まらないようにする
    equalsButton.addEventListener('click', () => {
        try {
            // eval文字列の式を計算してくれる関数
            display.value = eval(display.value);
            // エラー表示
        } catch (error) {
            display.value = 'Error';
        }
    });
});