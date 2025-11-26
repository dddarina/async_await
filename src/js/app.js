import { GameSavingLoader } from "./GameSavingLoader.js";

(async () => {
  try {
    const saving = await GameSavingLoader.load();
    console.log('Игра сохранена:', saving);

  } catch (error) {
    console.error('Ошибка сохранения игры:', error.message);
  }
})();