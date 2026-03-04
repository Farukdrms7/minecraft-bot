const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'jokeycraft.falix.gg',
  port: 25565,
  username: 'AFKBot'
})

bot.on('spawn', () => {
  console.log("Bot giriş yaptı!")
})
