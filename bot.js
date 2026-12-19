const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'CampfireSMPmc.aternos.me',
  port: 63089,
  username: 'valera',
  version: '1.21.11',
  auth: 'offline'
})

let authDone = false

bot.on('message', (jsonMsg) => {
  if (authDone) return
  const msg = jsonMsg.toString()

  if (/register|регистр|trigger/i.test(msg)) {
    bot.chat('/trigger register set 3333333')
    authDone = true
    console.log('Отправлена команда регистрации')
  }
})

bot.on('spawn', () => {
  console.log('Бот успешно вошёл в мир!')
})

bot.on('error', (err) => console.log('Ошибка:', err))
bot.on('end', () => console.log('Бот отключился'))
