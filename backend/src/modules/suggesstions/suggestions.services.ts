import { SuggestionRepository } from "./suggestions.repository";

export class SuggestionService {
  constructor(private suggestionRepo = new SuggestionRepository()) { }
  
  async getSuggestions(user_id: string) {
    try {
      return await this.suggestionRepo.getSuggestions(user_id);
    } catch (error) {
      throw new Error(`Suggestion Services Error: ${error}`);
    }
  }
}