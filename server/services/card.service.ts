import { CardDB } from '../db/mongodb';
import type { ICard } from '../db/schemas';
import { nanoid } from 'nanoid';

/**
 * Card service - manages payment cards with tokenization
 */
export class CardService {
  /**
   * Validate card number using Luhn algorithm
   */
  static validateCardNumber(cardNumber: string): boolean {
    const digits = cardNumber.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) return false;

    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits[i], 10);

      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  }

  /**
   * Get card brand from card number
   */
  static getCardBrand(cardNumber: string): 'visa' | 'mastercard' | 'amex' | 'discover' {
    const number = cardNumber.replace(/\D/g, '');

    if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(number)) {
      return 'visa';
    } else if (/^5[1-5][0-9]{14}$/.test(number)) {
      return 'mastercard';
    } else if (/^3[47][0-9]{13}$/.test(number)) {
      return 'amex';
    } else if (/^6(?:011|5[0-9]{2})[0-9]{12}$/.test(number)) {
      return 'discover';
    }
    return 'visa';
  }

  /**
   * Add a new card
   */
  static async addCard(
    userId: string,
    cardData: {
      cardholderName: string;
      cardNumber: string;
      expiryMonth: number;
      expiryYear: number;
      cvv: string;
    }
  ): Promise<ICard> {
    // Validate card number
    if (!this.validateCardNumber(cardData.cardNumber)) {
      throw new Error('Invalid card number');
    }

    // Get brand
    const brand = this.getCardBrand(cardData.cardNumber);

    // Get last 4 digits
    const last4 = cardData.cardNumber.slice(-4);

    // Generate card token
    const cardToken = `card_${nanoid()}`;

    return await CardDB.create({
      userId,
      cardholderName: cardData.cardholderName,
      cardNumber: cardData.cardNumber,
      last4,
      expiryMonth: cardData.expiryMonth,
      expiryYear: cardData.expiryYear,
      cvv: cardData.cvv,
      brand,
      cardToken,
      status: 'active',
      isDefault: false,
    });
  }

  /**
   * Get user cards
   */
  static async getUserCards(userId: string): Promise<ICard[]> {
    return await CardDB.findByUserId(userId);
  }

  /**
   * Get card by ID
   */
  static async getCard(cardId: string): Promise<ICard | null> {
    return await CardDB.findById(cardId);
  }

  /**
   * Update card
   */
  static async updateCard(cardId: string, updates: Partial<ICard>): Promise<ICard | null> {
    return await CardDB.update(cardId, updates);
  }

  /**
   * Set default card
   */
  static async setDefaultCard(userId: string, cardId: string): Promise<void> {
    await CardDB.setDefault(userId, cardId);
  }

  /**
   * Block card
   */
  static async blockCard(cardId: string): Promise<ICard | null> {
    return await CardDB.update(cardId, {
      status: 'blocked',
    });
  }

  /**
   * Unblock card
   */
  static async unblockCard(cardId: string): Promise<ICard | null> {
    return await CardDB.update(cardId, {
      status: 'active',
    });
  }

  /**
   * Delete card
   */
  static async deleteCard(cardId: string): Promise<boolean> {
    return await CardDB.delete(cardId);
  }
}
