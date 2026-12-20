
const {
  Client,
  GatewayIntentBits,
  SlashCommandBuilder,
  REST,
  Routes
} = require("discord.js");

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check bot status"),

  new SlashCommandBuilder()
    .setName("panel")
    .setDescription("Open bot panel")
];

client.once("ready", async () => {
  console.log(`Bot online: ${client.user.tag}`);

  const rest = new REST({ version: "10" }).setToken(token);

  await rest.put(
    Routes.applicationGuildCommands(clientId, guildId),
    { body: commands.map(c => c.toJSON()) }
  );

  console.log("Commands registered!");
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("🏓 Pong! Bot is online!");
  }

  if (interaction.commandName === "panel") {
    await interaction.reply({
      content:
        "🚀 **BOT CONTROL PANEL**\n\n" +
        "💎 Credits: Demo mode\n" +
        "🛡️ Secure development mode\n\n" +
        "Your bot is working!",
      ephemeral: true
    });
  }
});

client.login(token);
