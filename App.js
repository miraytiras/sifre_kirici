import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

// 👇 SADECE BURADAKİ 'SUPABASE_KEY' YERİNİ KENDİ ANAHTARINLA DEĞİŞTİR
const SUPABASE_URL = 'https://pvccuxaluiynzeqqtrpe.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2Y2N1eGFsdWl5bnplcXF0cnBlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMTIwMDAsImV4cCI6MjExMjU4ODAwMH0.lKjpsmWzqRNaOeoxFJrGpsm-ZM0fohbtuDjCiXKoNms';

const htmlContent = `
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>Şifre Kırıcı</title>
<style>
  * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  body { margin: 0; padding: 16px; background: #0f172a; color: #f8fafc; display: flex; flex-direction: column; align-items: center; }
  .card { width: 100%; max-width: 420px; background: #1e293b; border-radius: 16px; padding: 18px; margin-bottom: 14px; border: 1px solid #334155; }
  h1 { margin: 0 0 6px; font-size: 22px; text-align: center; color: #38bdf8; }
  p.sub { margin: 0 0 14px; font-size: 13px; text-align: center; color: #94a3b8; }
  .row { display: flex; gap: 8px; }
  input { flex: 1; padding: 12px; border-radius: 10px; border: 1px solid #475569; background: #0f172a; color: #fff; font-size: 18px; text-align: center; letter-spacing: 4px; outline: none; }
  input.name-input { letter-spacing: normal; text-align: left; font-size: 15px; }
  button { padding: 12px 16px; border: none; border-radius: 10px; background: #0284c7; color: #fff; font-weight: 700; font-size: 15px; cursor: pointer; }
  button.green { background: #16a34a; }
  button.gray { background: #475569; width: 100%; margin-top: 10px; }
  .log { margin-top: 12px; max-height: 170px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; }
  .item { background: #0f172a; padding: 8px 12px; border-radius: 8px; display: flex; justify-content: space-between; font-size: 14px; border: 1px solid #334155; }
  .win-box { display: none; margin-top: 14px; padding: 12px; background: #064e3b; border: 1px solid #10b981; border-radius: 12px; }
  .win-box h3 { margin: 0 0 8px; font-size: 15px; color: #6ee7b7; }
  .score-row { display: flex; justify-content: space-between; padding: 8px 10px; border-bottom: 1px solid #334155; font-size: 14px; }
  .score-row:last-child { border-bottom: none; }
</style>
</head>
<body>

<div class="card">
  <h1>🔐 Şifre Kırıcı</h1>
  <p class="sub">Rakamları birbirinden farklı 3 haneli gizli şifreyi bul!</p>

  <div class="row" id="guessBox">
    <input type="tel" id="guessInput" maxlength="3" placeholder="123" />
    <button onclick="checkGuess()">Dene</button>
  </div>

  <div class="win-box" id="winBox">
    <h3 id="winText">Tebrikler! Şifreyi buldun.</h3>
    <div class="row">
      <input type="text" id="playerName" class="name-input" placeholder="Adın Soyadın" />
      <button class="green" onclick="saveScore()">Kaydet</button>
    </div>
  </div>

  <div class="log" id="logList"></div>
  <button class="gray" onclick="resetGame()">Yeni Oyun</button>
</div>

<div class="card">
  <h1 style="font-size:17px; color:#fbbf24;">🏆 En İyi Şifre Kırıcılar</h1>
  <div id="leaderboard" style="margin-top:8px; color:#94a3b8; font-size:13px;">Yükleniyor...</div>
</div>

<script>
  const URL = '${SUPABASE_URL}';
  const KEY = '${SUPABASE_KEY}';
  let secret = '';
  let attempts = 0;

  function generateSecret() {
    const digits = ['0','1','2','3','4','5','6','7','8','9'];
    let res = '';
    while (res.length < 3) {
      const idx = Math.floor(Math.random() * digits.length);
      res += digits.splice(idx, 1)[0];
    }
    return res;
  }

  function resetGame() {
    secret = generateSecret();
    attempts = 0;
    document.getElementById('logList').innerHTML = '';
    document.getElementById('guessInput').value = '';
    document.getElementById('guessBox').style.display = 'flex';
    document.getElementById('winBox').style.display = 'none';
  }

  function checkGuess() {
    const val = document.getElementById('guessInput').value.trim();
    if (!/^\\d{3}$/.test(val) || new Set(val).size !== 3) {
      alert('Lütfen rakamları farklı 3 haneli bir sayı girin.');
      return;
    }
    attempts++;
    let exact = 0, misplaced = 0;
    for (let i = 0; i < 3; i++) {
      if (val[i] === secret[i]) exact++;
      else if (secret.includes(val[i])) misplaced++;
    }

    const log = document.getElementById('logList');
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = '<span><b>#' + attempts + '</b> → ' + val + '</span><span>🟢 ' + exact + ' Yerinde &nbsp; 🟡 ' + misplaced + ' Yanlış Yer</span>';
    log.prepend(div);
    document.getElementById('guessInput').value = '';

    if (exact === 3) {
      document.getElementById('guessBox').style.display = 'none';
      document.getElementById('winBox').style.display = 'block';
      document.getElementById('winText').innerText = '🎉 Tebrikler! ' + attempts + ' denemede kırdın!';
    }
  }

  async function loadScores() {
    const board = document.getElementById('leaderboard');
    try {
      const res = await fetch(URL + '/rest/v1/sifre_skorlar?select=oyuncu_adi,deneme_sayisi&order=deneme_sayisi.asc&limit=10', {
        headers: { 'apikey': KEY, 'Authorization': 'Bearer ' + KEY }
      });
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) {
        board.innerHTML = 'Henüz kayıtlı skor yok. İlk sen ol!';
        return;
      }
      board.innerHTML = data.map((s, i) =>
        '<div class="score-row"><span><b>' + (i + 1) + '.</b> ' + s.oyuncu_adi + '</span><span>' + s.deneme_sayisi + ' deneme</span></div>'
      ).join('');
    } catch (e) {
      board.innerHTML = 'Skorlar yüklenemedi.';
    }
  }

  async function saveScore() {
    const name = document.getElementById('playerName').value.trim();
    if (!name) { alert('Lütfen adınızı girin.'); return; }
    try {
      const res = await fetch(URL + '/rest/v1/sifre_skorlar', {
        method: 'POST',
        headers: {
          'apikey': KEY,
          'Authorization': 'Bearer ' + KEY,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({ oyuncu_adi: name, deneme_sayisi: attempts })
      });
      if (res.ok) {
        document.getElementById('winBox').style.display = 'none';
        document.getElementById('playerName').value = '';
        loadScores();
      } else {
        alert('Kaydedilemedi. Supabase izinlerini kontrol edin.');
      }
    } catch (e) {
      alert('Bağlantı hatası.');
    }
  }

  resetGame();
  loadScores();
</script>
</body>
</html>
`;

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <WebView originWhitelist={['*']} source={{ html: htmlContent }} javaScriptEnabled />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
});