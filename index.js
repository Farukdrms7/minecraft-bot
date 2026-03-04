const mineflayer = require('mineflayer')

function createBot() {
  const bot = mineflayer.createBot({
    host: 'jokeycraft.falix.gg', // senin sunucu IP
    port: 25565,
    username: 'AFKBot',
    auth: 'offline' // Cracked sunucu için
  })

  bot.on('spawn', () => {
    console.log("Bot giriş yaptı!")
  })

  bot.on('end', () => {
    console.log("Bot çıkış yaptı, 5 saniye sonra yeniden bağlanıyor...")
    setTimeout(() => {
      createBot() // Yeni bot oluşturuyoruz
    }, 5000)
  })

  bot.on('error', (err) => {
    console.log("Hata oluştu:", err)
  })
}

createBot() // Botu başlat
