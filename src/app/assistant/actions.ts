'use server';

import { z } from 'zod';
import { generateSalesTip } from '@/ai/flows/sales-tip-generator';

const SalesTipFormSchema = z.object({
  partnerNeeds: z
    .string()
    .min(10, { message: 'Partner needs must be at least 10 characters long.' }),
  platformFeatures: z
    .string()
    .min(10, { message: 'Platform features must be at least 10 characters long.' }),
});

export type SalesTipFormState = {
  message: string | null;
  salesTip: string | null;
  errors?: {
    partnerNeeds?: string[];
    platformFeatures?: string[];
  };
};

export async function getSalesTipAction(
  prevState: SalesTipFormState,
  formData: FormData
): Promise<SalesTipFormState> {
  const validatedFields = SalesTipFormSchema.safeParse({
    partnerNeeds: formData.get('partnerNeeds'),
    platformFeatures: formData.get('platformFeatures'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed. Please check your inputs.',
      salesTip: null,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateSalesTip(validatedFields.data);
    if (result.salesTip) {
      return {
        message: 'Successfully generated sales tip!',
        salesTip: result.salesTip,
      };
    } else {
      return {
        message: 'Failed to generate a tip. The AI returned an empty response.',
        salesTip: null,
      };
    }
  } catch (error) {
    console.error(error);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      salesTip: null,
    };
  }
}
