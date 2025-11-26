import read from "./reader.js";
import json from "./parser.js";

export class GameSavingLoader {
  static async load() {
    try {
      const data = await read();
      
      const jsonString = await json(data);
      
      const savingData = JSON.parse(jsonString);
      
      return {
        id: savingData.id,
        created: savingData.created,
        userInfo: {
          id: savingData.userInfo.id,
          name: savingData.userInfo.name,
          level: savingData.userInfo.level,
          points: savingData.userInfo.points
        }
      };
      
    } catch (error) {
      throw new Error(`GameSavingLoader failed: ${error.message}`);
    }
  }
}