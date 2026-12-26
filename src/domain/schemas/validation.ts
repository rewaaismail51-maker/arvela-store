import { z } from "zod";
import {
  PRODUCT_CATEGORIES,
  SKIN_CONCERNS,
  SKIN_TYPES,
  SORT_OPTIONS,
} from "@/domain/types/skincare";

export const SlugSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9-]+$/);

export const ProductFilterSchema = z.object({
  category: z.enum(PRODUCT_CATEGORIES).optional().catch(undefined),
  concern: z.enum(SKIN_CONCERNS).optional().catch(undefined),
  skinType: z.enum(SKIN_TYPES).optional().catch(undefined),
  sort: z.enum(SORT_OPTIONS).optional().catch("featured"),
  q: z
    .string()
    .trim()
    .max(60)
    .transform((val) => val.replace(/[<>{}[\]\\]/g, ""))
    .optional()
    .catch(undefined),
});

export const CartItemSchema = z.object({
  productId: z.string().trim().min(1).max(60),
  quantity: z.number().int().min(1).max(10),
});

export const CartStorageSchema = z.array(CartItemSchema).max(30);

export const WishlistStorageSchema = z.array(z.string().trim().min(1).max(60)).max(50);

export const RoutinePreferencesSchema = z.object({
  skinType: z.enum(SKIN_TYPES),
  concerns: z.array(z.enum(SKIN_CONCERNS)).min(1).max(3),
  sensitivityLevel: z.enum(["low", "high"]),
});