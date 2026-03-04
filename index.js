const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'jokeycraft.falix.gg', // senin sunucu IP’n
  port: 25565,
  username: 'AFKBot',
  auth: 'offline', // Cracked sunucu için gerekli
})

bot.on('spawn', () => {
  console.log("Bot giriş yaptı!")
})

// Sunucudan atılırsa tekrar bağlanması için
bot.on('end', () => {
  console.log("Bot çıkış yaptı, yeniden bağlanıyor...")
  setTimeout(() => {
    bot.connect() // Tekrar bağlan
  }, 5000) // 5 saniye sonra
})
