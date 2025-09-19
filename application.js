// application.js
const sound = document.getElementById('sound');
const btn = document.getElementById('btn');
const countdown = document.getElementById('countdown');
const quizBox = document.getElementById('quiz-container');
const question = document.getElementById('question');
const options = document.getElementById('options');

const quizzes = [
  { q: "オランダの首都は？", o: ["ウィーン", "アムステルダム", "リスボン"], a: "アムステルダム" },
  { q: "312 + 599 は？", o: ["901", "801", "911"], a: "911" },
  { q: "硫酸の化学式は？", o: ["CU2", "H2S", "H2SO4"], a: "H2SO4" },
  { q: "本能寺の変が起こったのは？", o: ["1582年", "1685年", "知らんわ"], a: "1582年" },
  { q: "食べられるきのこは何種類ある？", o: ["約1000", "約500", "約100"], a: "約100"},
];

const successMsg = [
  "昼寝でもしてリフレッシュしようぜ！",
  "ナイスファイト！",
  "たまにはアイス食べて休もうぜ！",
  "いい仕事したぜ！",
  "グッジョブ！",
  "十分がんばったぜ！"
];

// 成功メッセージをランダムに
function getRandomSuccessMessage() {
  return successMsg [Math.floor(Math.random() * successMsg.length)];
}

// タイマー機能
let timer = null;

btn.onclick = function() {
  if (timer) return;

  let sec = 10;
  btn.disabled = true;
  showQuiz();
  updateCountdown(sec);

  timer = setInterval(function() {
    if (--sec > 0) {
      updateCountdown(sec);
    } else {
      clearInterval(timer);
      explode();
    }
  }, 1000);
};

// カウントダウンを表示
function updateCountdown(s) {
  countdown.textContent = "爆発まであと" + s + "秒";
}

// クイズを表示
function showQuiz() {
  const q = quizzes[Math.floor(Math.random() * quizzes.length)];
  question.textContent = q.q;
  options.innerHTML = "";
  quizBox.style.display = "block";

  // 説明文を非表示に
  document.getElementById('explain').style.display = 'none'

  // 選択肢のボタンを作成
  q.o.forEach(function(opt) {
    const b = document.createElement("button");
    b.textContent = opt;
    b.classList.add("quiz-option");

    b.onclick = function() {
      if (opt === q.a) {
        clearInterval(timer);
        countdown.textContent = getRandomSuccessMessage();
        alert("爆破を解除しました");
        reset();
      } else {
        showFlashMessage("解除失敗・・・");
      }
    };

    options.appendChild(b);
  });
}

// フラッシュメッセージ
function showFlashMessage(text, duration) {
  if (typeof duration === "undefined") duration = 1000;

  const flash = document.getElementById('flash-message');
  flash.textContent = text;
  flash.classList.add('show');
  flash.style.display = 'block';

  // 指定秒後に非表示に
  setTimeout(function() {
    flash.classList.remove('show');
    setTimeout(function() {
      flash.style.display = 'none';
    }, 400);
  }, duration);
}

// 爆発処理
function explode() {
  countdown.textContent = "";
  quizBox.style.display = "none";
  document.body.classList.add("exploded");

  setTimeout(function() {
    sound.currentTime = 0;
    sound.play().catch(function() {});
    alert("世界が滅びました・・・");
    reset();
  }, 100);
}

function reset() {
  clearInterval(timer);
  timer = null;
  btn.disabled = false;
  quizBox.style.display = "none";
  document.body.classList.remove("exploded");
}

