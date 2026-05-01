// This file is auto-generated. Do not edit manually.
// Source: schema/openapi/build/bundle.json + frontend/src/__generated__/zod.ts + schema/field-labels.json

import { z } from "zod";
import { components as generatedComponents } from "./zod";
import labelsJson from "./field-labels.json";

const labels = labelsJson as Record<string, string>;
const labelOf = (field: string): string => labels[field] ?? field;

export const validationSchemas = {
  AnalysisCandidateItem:
    generatedComponents.schemas.AnalysisCandidateItem.extend({
      name: z
        .string()
        .trim()
        .min(1, `${labelOf("name")}は必須です。`),
      quantity: z.number().int().min(1),
    }),
  AnalysisResultResponse:
    generatedComponents.schemas.AnalysisResultResponse.extend({
      id: z
        .string()
        .trim()
        .min(1, `${labelOf("id")}は必須です。`),
      status: z.enum(["pending", "processing", "completed", "failed"]),
      foods: z.array(
        z.object({
          name: z
            .string()
            .trim()
            .min(1, `${labelOf("name")}は必須です。`),
          quantity: z.number().int().min(1),
        }),
      ),
      errorMessage: z
        .string()
        .trim()
        .min(1, `${labelOf("errorMessage")}は必須です。`)
        .nullable(),
    }),
  AssignRoleRequest: generatedComponents.schemas.AssignRoleRequest.extend({
    roleId: z
      .string()
      .trim()
      .min(26, `${labelOf("roleId")}は必須です。`)
      .max(26, `${labelOf("roleId")}は26文字以内で入力してください。`),
  }),
  AuthUserResponse: generatedComponents.schemas.AuthUserResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`),
    email: z
      .string()
      .trim()
      .min(1, `${labelOf("email")}は必須です。`)
      .email(`${labelOf("email")}の形式が正しくありません。`),
    roles: z.array(
      z
        .string()
        .trim()
        .min(1, `${labelOf("item")}は必須です。`),
    ),
    createdAt: z.string().trim().optional(),
    updatedAt: z.string().trim().optional(),
  }),
  CategoryResponse: generatedComponents.schemas.CategoryResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`),
    createdAt: z
      .string()
      .trim()
      .min(1, `${labelOf("createdAt")}は必須です。`),
    updatedAt: z
      .string()
      .trim()
      .min(1, `${labelOf("updatedAt")}は必須です。`),
  }),
  CategoryStoreRequest: generatedComponents.schemas.CategoryStoreRequest.extend(
    {
      name: z
        .string()
        .trim()
        .min(1, `${labelOf("name")}は必須です。`)
        .max(255, `${labelOf("name")}は255文字以内で入力してください。`),
    },
  ),
  ContainerResponse: generatedComponents.schemas.ContainerResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    userId: z
      .string()
      .trim()
      .min(1, `${labelOf("userId")}は必須です。`),
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`),
    type: z.enum(["fridge", "freezer", "room"]),
    createdAt: z
      .string()
      .trim()
      .min(1, `${labelOf("createdAt")}は必須です。`),
    updatedAt: z
      .string()
      .trim()
      .min(1, `${labelOf("updatedAt")}は必須です。`),
  }),
  ContainerStoreRequest:
    generatedComponents.schemas.ContainerStoreRequest.extend({
      name: z
        .string()
        .trim()
        .min(1, `${labelOf("name")}は必須です。`)
        .max(255, `${labelOf("name")}は255文字以内で入力してください。`),
      type: z.enum(["fridge", "freezer", "room"]),
    }),
  ContainerUpdateRequest:
    generatedComponents.schemas.ContainerUpdateRequest.extend({
      name: z
        .string()
        .trim()
        .min(1, `${labelOf("name")}は1文字以上で入力してください。`)
        .max(255, `${labelOf("name")}は255文字以内で入力してください。`)
        .optional(),
      type: z.enum(["fridge", "freezer", "room"]).optional(),
    }),
  ErrorResponse: generatedComponents.schemas.ErrorResponse.extend({
    message: z
      .string()
      .trim()
      .min(1, `${labelOf("message")}は必須です。`),
  }),
  FoodResponse: generatedComponents.schemas.FoodResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`),
    categoryId: z
      .string()
      .trim()
      .min(1, `${labelOf("categoryId")}は必須です。`)
      .nullable(),
    categoryName: z.string().trim().nullable().optional(),
    createdAt: z
      .string()
      .trim()
      .min(1, `${labelOf("createdAt")}は必須です。`),
    updatedAt: z
      .string()
      .trim()
      .min(1, `${labelOf("updatedAt")}は必須です。`),
  }),
  FoodStoreRequest: generatedComponents.schemas.FoodStoreRequest.extend({
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`)
      .max(255, `${labelOf("name")}は255文字以内で入力してください。`),
    categoryId: z
      .string()
      .trim()
      .min(26, `${labelOf("categoryId")}は必須です。`)
      .max(26, `${labelOf("categoryId")}は26文字以内で入力してください。`),
    containerId: z
      .string()
      .trim()
      .min(26, `${labelOf("containerId")}は必須です。`)
      .max(26, `${labelOf("containerId")}は26文字以内で入力してください。`),
  }),
  FoodUpdateRequest: generatedComponents.schemas.FoodUpdateRequest.extend({
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`)
      .max(255, `${labelOf("name")}は255文字以内で入力してください。`),
    categoryId: z
      .string()
      .trim()
      .min(26, `${labelOf("categoryId")}は必須です。`)
      .max(26, `${labelOf("categoryId")}は26文字以内で入力してください。`),
  }),
  ImageUploadRequest: generatedComponents.schemas.ImageUploadRequest.extend({
    image: z.unknown(),
  }),
  ImageUploadResponse: generatedComponents.schemas.ImageUploadResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    status: z.enum(["pending", "processing", "completed", "failed"]),
  }),
  InventoryConsumeRequest:
    generatedComponents.schemas.InventoryConsumeRequest.extend({
      quantity: z.number().int().min(1),
    }),
  InventoryHistoryResponse:
    generatedComponents.schemas.InventoryHistoryResponse.extend({
      id: z
        .string()
        .trim()
        .min(1, `${labelOf("id")}は必須です。`),
      inventoryId: z
        .string()
        .trim()
        .min(1, `${labelOf("inventoryId")}は必須です。`),
      eventType: z.enum([
        "created",
        "consumed",
        "moved",
        "expired",
        "discarded",
        "deleted",
        "updated",
      ]),
      payload: z.record(z.string(), z.unknown()),
      operatedBy: z
        .string()
        .trim()
        .min(1, `${labelOf("operatedBy")}は必須です。`),
      createdAt: z
        .string()
        .trim()
        .min(1, `${labelOf("createdAt")}は必須です。`),
    }),
  InventoryMoveRequest: generatedComponents.schemas.InventoryMoveRequest.extend(
    {
      containerId: z
        .string()
        .trim()
        .min(26, `${labelOf("containerId")}は必須です。`)
        .max(26, `${labelOf("containerId")}は26文字以内で入力してください。`),
    },
  ),
  InventoryResponse: generatedComponents.schemas.InventoryResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    userId: z
      .string()
      .trim()
      .min(1, `${labelOf("userId")}は必須です。`),
    foodId: z
      .string()
      .trim()
      .min(1, `${labelOf("foodId")}は必須です。`),
    containerId: z
      .string()
      .trim()
      .min(1, `${labelOf("containerId")}は必須です。`),
    quantity: z.number().int().min(0),
    expiredAt: z.string().trim().nullable().optional(),
    food: z
      .object({
        id: z
          .string()
          .trim()
          .min(1, `${labelOf("id")}は必須です。`),
        name: z
          .string()
          .trim()
          .min(1, `${labelOf("name")}は必須です。`),
        categoryId: z
          .string()
          .trim()
          .min(1, `${labelOf("categoryId")}は必須です。`)
          .nullable(),
        categoryName: z.string().trim().nullable().optional(),
        createdAt: z
          .string()
          .trim()
          .min(1, `${labelOf("createdAt")}は必須です。`),
        updatedAt: z
          .string()
          .trim()
          .min(1, `${labelOf("updatedAt")}は必須です。`),
      })
      .optional(),
    container: z
      .object({
        id: z
          .string()
          .trim()
          .min(1, `${labelOf("id")}は必須です。`),
        userId: z
          .string()
          .trim()
          .min(1, `${labelOf("userId")}は必須です。`),
        name: z
          .string()
          .trim()
          .min(1, `${labelOf("name")}は必須です。`),
        type: z.enum(["fridge", "freezer", "room"]),
        createdAt: z
          .string()
          .trim()
          .min(1, `${labelOf("createdAt")}は必須です。`),
        updatedAt: z
          .string()
          .trim()
          .min(1, `${labelOf("updatedAt")}は必須です。`),
      })
      .optional(),
    createdAt: z
      .string()
      .trim()
      .min(1, `${labelOf("createdAt")}は必須です。`),
    updatedAt: z
      .string()
      .trim()
      .min(1, `${labelOf("updatedAt")}は必須です。`),
  }),
  InventoryStoreRequest:
    generatedComponents.schemas.InventoryStoreRequest.extend({
      foodId: z
        .string()
        .trim()
        .min(26, `${labelOf("foodId")}は必須です。`)
        .max(26, `${labelOf("foodId")}は26文字以内で入力してください。`),
    }),
  InventoryUpdateRequest:
    generatedComponents.schemas.InventoryUpdateRequest.extend({
      containerId: z
        .string()
        .trim()
        .min(26, `${labelOf("containerId")}は必須です。`)
        .max(26, `${labelOf("containerId")}は26文字以内で入力してください。`),
      quantity: z.number().int().min(0),
      expiredAt: z.string().trim().optional(),
    }),
  LoginRequest: generatedComponents.schemas.LoginRequest.extend({
    email: z
      .string()
      .trim()
      .min(1, `${labelOf("email")}は必須です。`)
      .email(`${labelOf("email")}の形式が正しくありません。`)
      .max(255, `${labelOf("email")}は255文字以内で入力してください。`),
    password: z
      .string()
      .trim()
      .min(1, `${labelOf("password")}は必須です。`)
      .min(8, `${labelOf("password")}は8文字以上で入力してください。`)
      .regex(/[A-Za-z]/, "パスワードに英字を1文字以上含めてください。")
      .regex(/\d/, "パスワードに数字を1文字以上含めてください。")
      .max(255, `${labelOf("password")}は255文字以内で入力してください。`),
  }),
  LoginResponse: generatedComponents.schemas.LoginResponse.extend({
    token: z
      .string()
      .trim()
      .min(1, `${labelOf("token")}は必須です。`),
  }),
  LogoutResponse: generatedComponents.schemas.LogoutResponse.extend({
    message: z.string().trim().optional(),
  }),
  PageInfo: generatedComponents.schemas.PageInfo.extend({
    currentPage: z.number().int().min(1),
    perPage: z.number().int().min(1),
    totalItems: z.number().int().min(0),
    totalPages: z.number().int().min(0),
  }),
  PasswordResetExecuteRequest:
    generatedComponents.schemas.PasswordResetExecuteRequest.extend({
      token: z
        .string()
        .trim()
        .min(1, `${labelOf("token")}は必須です。`)
        .max(255, `${labelOf("token")}は255文字以内で入力してください。`),
      email: z
        .string()
        .trim()
        .min(1, `${labelOf("email")}は必須です。`)
        .email(`${labelOf("email")}の形式が正しくありません。`)
        .max(255, `${labelOf("email")}は255文字以内で入力してください。`),
      password: z
        .string()
        .trim()
        .min(1, `${labelOf("password")}は必須です。`)
        .min(8, `${labelOf("password")}は8文字以上で入力してください。`)
        .regex(/[A-Za-z]/, "パスワードに英字を1文字以上含めてください。")
        .regex(/\d/, "パスワードに数字を1文字以上含めてください。")
        .max(255, `${labelOf("password")}は255文字以内で入力してください。`)
        .regex(
          new RegExp("^(?=.*[A-Za-z])(?=.*\\d).+$"),
          `${labelOf("password")}の形式が正しくありません。`,
        ),
      password_confirmation: z
        .string()
        .trim()
        .min(1, `${labelOf("password_confirmation")}は必須です。`)
        .min(
          8,
          `${labelOf("password_confirmation")}は8文字以上で入力してください。`,
        )
        .regex(/[A-Za-z]/, "パスワードに英字を1文字以上含めてください。")
        .regex(/\d/, "パスワードに数字を1文字以上含めてください。")
        .max(
          255,
          `${labelOf("password_confirmation")}は255文字以内で入力してください。`,
        )
        .regex(
          new RegExp("^(?=.*[A-Za-z])(?=.*\\d).+$"),
          `${labelOf("password_confirmation")}の形式が正しくありません。`,
        ),
    }),
  PasswordResetExecuteResponse:
    generatedComponents.schemas.PasswordResetExecuteResponse.extend({
      success: z.union([z.literal(true)]),
      data: z.object({
        message: z
          .string()
          .trim()
          .min(1, `${labelOf("message")}は必須です。`),
      }),
      error: z.record(z.string(), z.unknown()).nullable(),
    }),
  PasswordResetRequest: generatedComponents.schemas.PasswordResetRequest.extend(
    {
      email: z
        .string()
        .trim()
        .min(1, `${labelOf("email")}は必須です。`)
        .email(`${labelOf("email")}の形式が正しくありません。`)
        .max(255, `${labelOf("email")}は255文字以内で入力してください。`),
    },
  ),
  PasswordResetResponse:
    generatedComponents.schemas.PasswordResetResponse.extend({
      success: z.union([z.literal(true)]),
      data: z.object({
        message: z
          .string()
          .trim()
          .min(1, `${labelOf("message")}は必須です。`),
        expiresIn: z.number().int().min(1),
      }),
      error: z.record(z.string(), z.unknown()).nullable(),
    }),
  PermissionResponse: generatedComponents.schemas.PermissionResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`),
    createdAt: z
      .string()
      .trim()
      .min(1, `${labelOf("createdAt")}は必須です。`),
    updatedAt: z
      .string()
      .trim()
      .min(1, `${labelOf("updatedAt")}は必須です。`),
  }),
  RegisterEmailRequest: generatedComponents.schemas.RegisterEmailRequest.extend(
    {
      email: z
        .string()
        .trim()
        .min(1, `${labelOf("email")}は必須です。`)
        .email(`${labelOf("email")}の形式が正しくありません。`)
        .max(255, `${labelOf("email")}は255文字以内で入力してください。`),
    },
  ),
  RegisterEmailResponse:
    generatedComponents.schemas.RegisterEmailResponse.extend({
      success: z.union([z.literal(true)]),
      data: z.object({
        message: z
          .string()
          .trim()
          .min(1, `${labelOf("message")}は必須です。`),
        expiresIn: z.number().int().min(1),
        registrationId: z
          .string()
          .trim()
          .min(1, `${labelOf("registrationId")}は必須です。`),
      }),
      error: z.record(z.string(), z.unknown()).nullable(),
    }),
  RegisterPasswordRequest:
    generatedComponents.schemas.RegisterPasswordRequest.extend({
      registrationId: z
        .string()
        .trim()
        .min(1, `${labelOf("registrationId")}は必須です。`)
        .max(
          255,
          `${labelOf("registrationId")}は255文字以内で入力してください。`,
        ),
      password: z
        .string()
        .trim()
        .min(1, `${labelOf("password")}は必須です。`)
        .min(8, `${labelOf("password")}は8文字以上で入力してください。`)
        .regex(/[A-Za-z]/, "パスワードに英字を1文字以上含めてください。")
        .regex(/\d/, "パスワードに数字を1文字以上含めてください。")
        .max(255, `${labelOf("password")}は255文字以内で入力してください。`)
        .regex(
          new RegExp("^(?=.*[A-Za-z])(?=.*\\d).+$"),
          `${labelOf("password")}の形式が正しくありません。`,
        ),
      password_confirmation: z
        .string()
        .trim()
        .min(1, `${labelOf("password_confirmation")}は必須です。`)
        .min(
          8,
          `${labelOf("password_confirmation")}は8文字以上で入力してください。`,
        )
        .regex(/[A-Za-z]/, "パスワードに英字を1文字以上含めてください。")
        .regex(/\d/, "パスワードに数字を1文字以上含めてください。")
        .max(
          255,
          `${labelOf("password_confirmation")}は255文字以内で入力してください。`,
        )
        .regex(
          new RegExp("^(?=.*[A-Za-z])(?=.*\\d).+$"),
          `${labelOf("password_confirmation")}の形式が正しくありません。`,
        ),
    }),
  RegisterPasswordResponse:
    generatedComponents.schemas.RegisterPasswordResponse.extend({
      success: z.union([z.literal(true)]),
      data: z.object({
        message: z
          .string()
          .trim()
          .min(1, `${labelOf("message")}は必須です。`),
        token: z
          .string()
          .trim()
          .min(1, `${labelOf("token")}は必須です。`),
        token_type: z
          .string()
          .trim()
          .min(1, `${labelOf("token_type")}は必須です。`),
        expires_in: z.number().int().min(1),
      }),
      error: z.record(z.string(), z.unknown()).nullable(),
    }),
  RegisterRequest: generatedComponents.schemas.RegisterRequest.extend({
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`)
      .max(255, `${labelOf("name")}は255文字以内で入力してください。`),
    email: z
      .string()
      .trim()
      .min(1, `${labelOf("email")}は必須です。`)
      .email(`${labelOf("email")}の形式が正しくありません。`)
      .max(255, `${labelOf("email")}は255文字以内で入力してください。`),
    password: z
      .string()
      .trim()
      .min(1, `${labelOf("password")}は必須です。`)
      .min(8, `${labelOf("password")}は8文字以上で入力してください。`)
      .regex(/[A-Za-z]/, "パスワードに英字を1文字以上含めてください。")
      .regex(/\d/, "パスワードに数字を1文字以上含めてください。")
      .max(255, `${labelOf("password")}は255文字以内で入力してください。`),
    password_confirmation: z
      .string()
      .trim()
      .min(1, `${labelOf("password_confirmation")}は必須です。`)
      .min(
        8,
        `${labelOf("password_confirmation")}は8文字以上で入力してください。`,
      )
      .regex(/[A-Za-z]/, "パスワードに英字を1文字以上含めてください。")
      .regex(/\d/, "パスワードに数字を1文字以上含めてください。")
      .max(
        255,
        `${labelOf("password_confirmation")}は255文字以内で入力してください。`,
      ),
  }),
  RegisterVerifyRequest:
    generatedComponents.schemas.RegisterVerifyRequest.extend({
      registrationId: z
        .string()
        .trim()
        .min(1, `${labelOf("registrationId")}は必須です。`)
        .max(
          255,
          `${labelOf("registrationId")}は255文字以内で入力してください。`,
        ),
      token: z
        .string()
        .trim()
        .min(32, `${labelOf("token")}は必須です。`)
        .max(255, `${labelOf("token")}は255文字以内で入力してください。`),
    }),
  RegisterVerifyResponse:
    generatedComponents.schemas.RegisterVerifyResponse.extend({
      success: z.union([z.literal(true)]),
      data: z.object({
        message: z
          .string()
          .trim()
          .min(1, `${labelOf("message")}は必須です。`),
      }),
      error: z.record(z.string(), z.unknown()).nullable(),
    }),
  RoleResponse: generatedComponents.schemas.RoleResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`),
    createdAt: z
      .string()
      .trim()
      .min(1, `${labelOf("createdAt")}は必須です。`),
    updatedAt: z
      .string()
      .trim()
      .min(1, `${labelOf("updatedAt")}は必須です。`),
  }),
  UserResponse: generatedComponents.schemas.UserResponse.extend({
    id: z
      .string()
      .trim()
      .min(1, `${labelOf("id")}は必須です。`),
    name: z
      .string()
      .trim()
      .min(1, `${labelOf("name")}は必須です。`),
    email: z
      .string()
      .trim()
      .min(1, `${labelOf("email")}は必須です。`)
      .email(`${labelOf("email")}の形式が正しくありません。`),
    roles: z
      .array(
        z
          .string()
          .trim()
          .min(1, `${labelOf("item")}は必須です。`),
      )
      .optional(),
    createdAt: z
      .string()
      .trim()
      .min(1, `${labelOf("createdAt")}は必須です。`),
    updatedAt: z
      .string()
      .trim()
      .min(1, `${labelOf("updatedAt")}は必須です。`),
  }),
  ValidationErrorResponse:
    generatedComponents.schemas.ValidationErrorResponse.extend({
      message: z
        .string()
        .trim()
        .min(1, `${labelOf("message")}は必須です。`),
      errors: z.record(
        z.string(),
        z.array(
          z
            .string()
            .trim()
            .min(1, `${labelOf("item")}は必須です。`),
        ),
      ),
    }),
} as const;

export type ValidationSchemaName = keyof typeof validationSchemas;
