/*
 * Author: Luke Benjamin May
 * Website: lukemay.com
 *
 * Copyright © 2025-2026 Luke B. May. All rights reserved.
 *
 * This is part of my personal portfolio.
 * No permission is granted to copy, modify, distribute, or use this code.
 */
import type { StateCreator } from "zustand";

export type Immer = ["zustand/immer", never];

export type SliceCreator<Slice, FullStore = unknown> = StateCreator<FullStore, [Immer], [], Slice>;

export type Validator<T> = (newValue: T, currentValue: T) => boolean;

export type ValidatorMap<T> = {
  [K in keyof T]?: Validator<T[K]>;
};

export type BasicStateKeys<T> = {
  [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;
} & {
  [K in keyof T as `reset${Capitalize<string & K>}`]: () => void;
} & {
  [K in keyof T as T[K] extends boolean ? `toggle${Capitalize<string & K>}` : never]: () => void;
} & {
  [K in keyof T as T[K] extends boolean ? `enable${Capitalize<string & K>}` : never]: () => void;
} & {
  [K in keyof T as T[K] extends boolean ? `disable${Capitalize<string & K>}` : never]: () => void;
};

const capitalize = (key: string): string => {
  const first = key[0];
  if (first === undefined) return key;
  return first.toUpperCase() + key.slice(1);
};

export const generateGetSetReset =
  <T extends object>(defaults: T, validators: ValidatorMap<T> = {} as ValidatorMap<T>) =>
  (set: any, get: () => T) => ({
    ...defaults,

    // Setters with optional validation
    ...(Object.fromEntries(
      Object.entries(defaults).map(([key]) => {
        const validator = validators[key as keyof T];
        const setterName = `set${capitalize(key)}`;

        return [
          setterName,
          (value: unknown) => {
            if (validator) {
              const currentValue = get()[key as keyof T];
              if (!validator(value as T[keyof T], currentValue)) return;
            }
            set((draft: T) => {
              (draft as any)[key] = value;
            });
          },
        ];
      }),
    ) as BasicStateKeys<T>),

    // Resetters
    ...(Object.fromEntries(
      Object.keys(defaults).map((key) => [
        `reset${capitalize(key)}`,
        () =>
          set((draft: T) => {
            (draft as any)[key] = defaults[key as keyof T];
          }),
      ]),
    ) as BasicStateKeys<T>),

    // Toggles (only for booleans)
    ...(Object.fromEntries(
      Object.entries(defaults)
        .filter(([, v]) => typeof v === "boolean")
        .map(([key]) => [
          `toggle${capitalize(key)}`,
          () =>
            set((draft: T) => {
              (draft as any)[key] = !(draft as any)[key];
            }),
        ]),
    ) as BasicStateKeys<T>),

    // Enable / Disable (only for booleans)
    ...(Object.fromEntries(
      Object.entries(defaults)
        .filter(([, v]) => typeof v === "boolean")
        .flatMap(([key]) => {
          const cap = capitalize(key);
          return [
            [
              `enable${cap}`,
              () =>
                set((draft: T) => {
                  (draft as any)[key] = true;
                }),
            ],
            [
              `disable${cap}`,
              () =>
                set((draft: T) => {
                  (draft as any)[key] = false;
                }),
            ],
          ];
        }),
    ) as BasicStateKeys<T>),
  });
