import { ReactNode } from 'react';
import { ColorTokens } from '../../tokens/colors';
type ThemeMode = 'light' | 'dark';
type ThemeContextType = {
    mode: ThemeMode;
    toggleTheme: () => void;
};
export declare const ThemeContext: import('react').Context<ThemeContextType>;
export declare const useThemeMode: () => ThemeContextType;
export type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
export type MyThemeProviderProps = {
    children: ReactNode;
    themeOverrides?: DeepPartial<ColorTokens>;
};
declare const MyThemeProvider: ({ children, themeOverrides }: MyThemeProviderProps) => import("react/jsx-runtime").JSX.Element;
export default MyThemeProvider;
