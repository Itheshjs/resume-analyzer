/**
 * Represents a question for a specific field.
 */
export interface Question {
  /**
   * The question text.
   */
  text: string;
}

/**
 * Asynchronously retrieves interview questions for a given field.
 *
 * @param field The field for which to retrieve questions.
 * @returns A promise that resolves to an array of Question objects.
 */
export async function getInterviewQuestions(field: string): Promise<Question[]> {
  // TODO: Implement this by calling an API.
  return [
    {
      text: 'Tell me about yourself.'
    },
    {
      text: 'Why are you interested in this field?'
    }
  ];
}
