// Require Max Event Limit
require("events").EventEmitter.prototype._maxListeners = 1000;

const { Client, GatewayIntentBits, Partials, EmbedBuilder } = require('discord.js');
const exilied_client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages
    ],
    partials: [Partials.Channel]
});
const exilied_config = require('./yolo_config.json');
const { log_discord_exilied_auth_online } = require('./yolo_config.json');
const prefix = exilied_config.prefix;
const fetch = require('node-fetch');
const moment = require('moment');

const exilied_bestyfir3tm = exilied_config.ruolo;

// AVVIO BOT E CONNESSIONE AL WEB PANEL
exilied_client.on('ready', () => {
    console.log('======================================================');
    console.log('🚀 [PowerAC Bot] - Started Correctly');
    console.log('👑 [PowerAC Bot] - Dev By Yolo#5921 & AI Studio');
    console.log('📁 [PowerAC Bot] - Configuration Loaded');
    console.log(`🌐 [PowerAC Bot] - Connected to Web Panel API: ${exilied_config.api_url}`);
    console.log('======================================================');
    
    exilied_client.user.setPresence({ activities: [{ name: exilied_config.activity }], status: "dnd"});
    
    exilied_client.channels.fetch(log_discord_exilied_auth_online)
    .then(channel => {
        const inviamessaggio = new EmbedBuilder()
        .setColor('#00ffbb')
        .setTitle('PowerAC License System V2 - Web API Mode')
        .setDescription('**Secure Bot is online and connected to your Web Dashboard!**')
        .setThumbnail('https://cdn.discordapp.com/attachments/865187223673765894/906295519423369247/re.png')
        .addFields(
            { name: 'Prefix', value: `\`${prefix}\``, inline: true },
            { name: 'Commands available', value: `\`${prefix}creakey\`, \`${prefix}setip\`, \`${prefix}time\`, \`${prefix}delkey\`, \`${prefix}listkey\`, \`${prefix}checkkey\``, inline: true }
        )
        .setFooter({ text: 'PowerAC Protection • Protection Matrix V4' })
        .setTimestamp();
        
        channel.send({ embeds: [inviamessaggio] });
    }).catch(err => console.log("Log channel defined in config was not found. Bot is still running."));
});

// GESTIONE COMANDO CREA CHIAVE (CREAKEY)
exilied_client.on('messageCreate', async message => {
    if (message.content.startsWith(`${prefix}creakey`)) {
        if (message.guild === null) {
            message.channel.send('**Non hai i permessi per usare questo comando!**');
            return;
        }
        
        var tagpersona = message.author.tag;
        
        if (message.member.roles.cache.has(exilied_bestyfir3tm)) {
            
            function creaid() {
                var base = 'VAC-';
                var result = base;
                var length = 20;
                var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; // Clean clean keys uppercase
                for (var i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)];
                return result;
            }
            
            var string = creaid();
            const argomento = message.content.slice(prefix.length).trim().split(/ +/g);
            let tier = 'Premium';
            let tempo = argomento[1];
            
            const firstArg = argomento[1] ? argomento[1].toLowerCase() : '';
            const validTiers = ['free', 'premium', 'exclusive'];
            if (validTiers.includes(firstArg)) {
                tier = firstArg.charAt(0).toUpperCase() + firstArg.slice(1);
                tempo = argomento[2];
            }

            if (tempo == undefined || isNaN(parseInt(tempo))) {
                return message.reply(
                    "**Command Usage Examples:**\n" +
                    `• \`${prefix}creakey [Tier] [Days] @User\`\n` +
                    `• \`${prefix}creakey Premium 30 @User\`\n` +
                    `• \`${prefix}creakey Exclusive 99999 @User\` (Lifetime)\n\n` +
                    `*Available Tiers: Free, Premium, Exclusive*`
                );
            }
            
            let targetUser = message.mentions.users.first();
            if (!targetUser) return message.reply(`**Need To Tag A Player! Example: \`${prefix}creakey ${tier} ${tempo} @User\`**`);

            // Format duration display
            const isLifetime = parseInt(tempo) >= 99999;
            const durationDisplay = isLifetime ? "Lifetime" : `${tempo} Days`;

            message.reply(`**Key Generated Successfully!**\n🔑 **Key**: \`${string}\`\n🛡️ **Tier**: \`${tier}\`\n📅 **Duration**: \`${durationDisplay}\``);
            targetUser.send(`**Your Anticheat License Key Is**: \`${string}\`\n**Tier**: **${tier}**\n**Duration**: **${durationDisplay}**\n*You can redeem this key in your Web Dashboard to register your server!*`).catch(() => {});
            
            // Random resultip to keep compatibility with old database expectations
            var resultip = '0.0.0.0';

            const params = new URLSearchParams();
            params.append('action', 'generate');
            params.append('secret', exilied_config.api_secret);
            params.append('license', string);
            params.append('total_time', tempo);
            params.append('tier', tier);
            params.append('created_by', tagpersona);
            params.append('userid', targetUser.id);
            params.append('ip', resultip);

            fetch(exilied_config.api_url, { method: 'POST', body: params })
                .then(res => res.json())
                .then(json => {
                    if (json.status !== 'success') {
                        console.log("API Insert Key Error: " + json.message);
                    } else {
                        console.log(`[BOT] Successfully created key ${string} on Web Panel!`);
                    }
                }).catch(err => console.error("Could not reach Web Panel API. Make sure your web server is running!", err));
        } else {
            message.channel.send("🖕 Idiot, I'm not here to help you");
        }
    }
});

// Set IP
exilied_client.on('messageCreate', async message => {
    if (message.content.startsWith(`${prefix}setip`)) {
		if (message.guild === null) {
            message.channel.send('**You Don\'t Have Permission For Use This Command**');
            return;
        }
        
		if (message.member.roles.cache.has(exilied_bestyfir3tm)) {
            const argomento = message.content.slice(prefix.length).split(/ +/g);
            if (argomento[1] == undefined) return message.reply("You Need To Insert A License Key! Format: `$setip <license> <IP>`");
            if (argomento[2] == undefined) return message.reply("You Need To Insert An IP! Format: `$setip <license> <IP>`");
     
            const params = new URLSearchParams();
            params.append('action', 'setip');
            params.append('secret', exilied_config.api_secret);
            params.append('license', argomento[1]);
            params.append('ip', argomento[2]);

            fetch(exilied_config.api_url, { method: 'POST', body: params })
                .then(res => res.json())
                .then(json => {
                    if (json.status === 'success') {
                        message.reply(`**The License**: \`${argomento[1]}\` \n**Has Been Successfully Set On IP**: \`${argomento[2]}\``);
                    } else {
                        message.reply(`❌ **API Error**: ${json.message || "Failed to set IP on dashboard database."}`);
                    }
                }).catch(err => console.error("Could not reach Web Panel API. Make sure your web server is running!", err));
		} else {
            message.channel.send("🖕 Idiot, I'm not here to help you");
        }
    }
}); 

// Time Check
exilied_client.on('messageCreate', async message => {
    if (message.content.startsWith(`${prefix}time`)) {
        let automex = message.author;
        if (message.guild == undefined) {
            message.reply("YOU CAN'T USE THIS COMMAND HERE...");
            return;
        }
        
        if (message.member.roles.cache.has(exilied_bestyfir3tm)) {
            const argomento = message.content.slice(prefix.length).split(/ +/g);
            var exilied_diocan = automex;
            
            if (argomento[1]) {
                let target = message.mentions.users.first() || { id: argomento[1] };
                exilied_diocan = target;
            }
            
            const params = new URLSearchParams();
            params.append('action', 'time');
            params.append('secret', exilied_config.api_secret);
            params.append('userid', exilied_diocan.id);

            fetch(exilied_config.api_url, { method: 'POST', body: params })
                .then(res => res.json())
                .then(json => {
                    let results = json.results || [];
                    if (results.length === 0) {
                        automex.send(`**The User <@${exilied_diocan.id}> Does Not Have An Active License Key.**`).catch(() => {});
                        return;
                    }
                    
                    const mUsed = results[0].used;
                    const mTotal = results[0].total_time;
                    var unixCreated = parseInt(mUsed, 10);
                    var durationDays = parseInt(mTotal, 10);
                    
                    function ConversioneTempo(UNIX_timestamp) {
                        if (durationDays >= 99999) {
                            return "Lifetime (Never Expires)";
                        }
                        var exilied_time = new Date(UNIX_timestamp * 1000);
                        var mesi = ['January','February','March','April','May','June','July','August','September','October','November','December'];
                        exilied_time.setDate(exilied_time.getDate() + durationDays);
                        return exilied_time.getDate() + ' ' + mesi[exilied_time.getMonth()] + ' ' + exilied_time.getFullYear() + ' ' + String(exilied_time.getHours()).padStart(2, '0') + ":" + String(exilied_time.getMinutes()).padStart(2, '0');
                    } 
                    
                    message.delete().catch(() => {});
                    var convert = ConversioneTempo(unixCreated);
                    automex.send(`🔍 **License Expiration Info** for <@${exilied_diocan.id}>:\n🕒 **Expires on**: **${convert}**`).catch(() => {});
                }).catch(err => console.error("Could not reach Web Panel API. Make sure your web server is running!", err));
        } else {
            automex.send("**You Dont Have A License Key**").catch(() => {});
        }
    }
});

// Delete License
exilied_client.on('messageCreate', async message => {
    if (message.content.startsWith(`${prefix}delkey`)) {
        if (message.guild == undefined) {
            message.reply('You Can\'t Use This Command here.');
            return;
        }
        
        if (message.member.roles.cache.has(exilied_bestyfir3tm)) {
            const argomento = message.content.slice(prefix.length).split(/ +/g);
            if (argomento[1] == undefined) return message.reply("You Need To Insert A License Key to delete!");
            
            const params = new URLSearchParams();
            params.append('action', 'delkey');
            params.append('secret', exilied_config.api_secret);
            params.append('license', argomento[1]);

            fetch(exilied_config.api_url, { method: 'POST', body: params })
                .then(res => res.json())
                .then(json => {
                    if (json.status === 'success') {
                        message.reply(`🗑️ **The License Key**: \`${argomento[1]}\` **Has Been Deleted Successfully** from Panel Database!`);
                    } else {
                        message.reply(`❌ **API Error**: ${json.message || "Failed to delete key."}`);
                    }
                }).catch(err => console.error("Could not reach Web Panel API. Make sure your web server is running!", err));
        } else {
            message.reply('Access Denied');
        }
    }
});

// List Keys
exilied_client.on('messageCreate', async message => {
    if (message.content.startsWith(`${prefix}listkey`)) {
        if (message.guild == undefined) {
            message.reply("**YOU CAN'T USE THIS COMMAND HERE**");
            return;
        }
        
        if (message.member.roles.cache.has(exilied_bestyfir3tm)) {
            var i = 1;
            const params = new URLSearchParams();
            params.append('action', 'listkey');
            params.append('secret', exilied_config.api_secret);

            fetch(exilied_config.api_url, { method: 'POST', body: params })
                .then(res => res.json())
                .then(json => {
                    let results = json.results || [];
                    if (results.length === 0) return message.channel.send("Nessuna chiave presente nel database.");
                    
                    const listOutput = results.map(r => {
                        const durationText = parseInt(r.total_time) >= 99999 ? "Lifetime" : `${r.total_time} Days`;
                        return `**[${i++}] Key:** \`${r.license}\` | **User:** <@${r.userid}> | **IP:** \`${r.ip}\` | **Duration:** \`${durationText}\` | **Created By:** \`${r.created_by}\``;
                    }).join('\n\n');
                    
                    // Split if message length is too long for Discord limits
                    if (listOutput.length > 2000) {
                        message.channel.send("Listing too many keys... Check console logs or Web Dashboard instead!");
                    } else {
                        message.channel.send(`📋 **Panel License Key List:**\n\n${listOutput}`);
                    }
                }).catch(err => console.error("Could not reach Web Panel API. Make sure your web server is running!", err));
        } else {
            message.reply("🖕 Idiot, I'm not here to help you");
        }
    }
});

// Check Key With Discord ID
exilied_client.on('messageCreate', async message => {
    if (message.content.startsWith(`${prefix}checkkey`)) {
        if (message.guild == undefined) {
            message.reply("**YOU CAN'T USE THIS COMMAND HERE**");
            return;
        }
        
        if (message.member.roles.cache.has(exilied_bestyfir3tm)) {
            const argomento = message.content.slice(prefix.length).split(/ +/g);
            if (argomento[1] == undefined) return message.reply("You Need to Insert a Discord User ID!");
            
            const params = new URLSearchParams();
            params.append('action', 'checkkey');
            params.append('secret', exilied_config.api_secret);
            params.append('userid', argomento[1]);

            fetch(exilied_config.api_url, { method: 'POST', body: params })
                .then(res => res.json())
                .then(json => {
                    let results = json.results || [];
                    if (results.length === 0) return message.reply(`This User ID \`${argomento[1]}\` Doesn't Have A License Key In Database.`);
                    
                    const MessaggioCheck = results.map(r => {
                        const durationText = parseInt(r.total_time) >= 99999 ? "Lifetime" : `${r.total_time} Days`;
                        return `🔑 **License Key**: \`${r.license}\` \n👤 **Discord ID**: <@${r.userid}> \n🌐 **IP**: \`${r.ip}\` \n📅 **Duration**: \`${durationText}\``;
                    }).join('\n');
                    
                    message.delete().catch(() => {});
                    message.reply(`🔍 **User Search Result:**\n${MessaggioCheck}`);
                }).catch(err => console.error("Could not reach Web Panel API. Make sure your web server is running!", err));
        } else {
            message.reply("🖕 Idiot, I'm not here to help you");
        }
    }
});

exilied_client.login(exilied_config.token);